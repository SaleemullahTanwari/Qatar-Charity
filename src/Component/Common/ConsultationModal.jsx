import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import {
  HandHeart,
  X,
  User,
  Phone,
  Mail,
  Heart,
  Info,
  UploadCloud,
  FileText,
  Shield,
  CircleAlert,
  Scale,
  CalendarDays,
  Send,
  Trash2,
} from "lucide-react";

// ⚠️ Apna WhatsApp number yahan likhein (country code ke sath, + aur spaces ke baghair)
const WHATSAPP_NUMBER = "97400000000";

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const HELP_OPTIONS = ["volunteer", "donate", "partner", "question"];
const CONTACT_OPTIONS = ["whatsapp", "phone", "email"];
const HELP_MESSAGE_LABELS = {
  volunteer: "Volunteer",
  donate: "Donate",
  partner: "Partner with us",
  question: "Ask a question",
};
const CONTACT_MESSAGE_LABELS = {
  whatsapp: "WhatsApp",
  phone: "Phone call",
  email: "Email",
};

const initialValues = {
  fullName: "",
  phone: "",
  email: "",
  helpType: "",
  message: "",
  contactMethod: "",
  consent: false,
};

const serif = "font-heading";

function validate(v) {
  const e = {};
  if (!v.fullName.trim()) e.fullName = "fullNameRequired";
  if (!v.phone.trim()) e.phone = "phoneRequired";
  else if (!/^\+?[0-9\s-]{8,15}$/.test(v.phone.trim()))
    e.phone = "phoneInvalid";
  if (!v.email.trim()) e.email = "emailRequired";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "emailInvalid";
  if (!v.helpType) e.helpType = "helpRequired";
  if (!v.message.trim())
    e.message = "messageRequired";
  if (!v.contactMethod) e.contactMethod = "contactMethodRequired";
  if (!v.consent) e.consent = "consentRequired";
  return e;
}

/* ---------- small helpers ---------- */

function SectionCard({ icon: Icon, title, children, tinted = false }) {
  return (
    <section
      className={`rounded-2xl border p-5 sm:p-6 ${
        tinted
          ? "border-[#e6d9d6] bg-[#ece2df]"
          : "border-[#ece4e0] bg-white"
      }`}
    >
      <h3
        className={`${serif} mb-5 flex items-center gap-2.5 text-xl font-semibold text-[#5a2530]`}
      >
        <Icon size={20} className="text-[#762638]" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#4a2c2c]">
        {label} {required && <span>*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-600">
          <CircleAlert size={14} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border text-base text-[#3b2323] placeholder:text-[#9b8a87] outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#762638] focus:ring-2 focus:ring-[#762638]/15 sm:text-sm";
const okStyle = "border-[#e5dcd8] bg-white";
const errStyle = "border-rose-200 bg-rose-50";

/* ---------- main component ---------- */

export default function ConsultationModal({ open, onClose }) {
  const { t } = useTranslation("home");
  const [values, setValues] = useState(initialValues);
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState(null);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);
  const showError = (name) =>
    (submitted || touched[name]) && errors[name] ? errors[name] : "";
  const translateError = (key) => key ? t(`supportForm.errors.${key}`) : "";

  // Esc se close + background scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const reset = () => {
    setValues(initialValues);
    setFiles([]);
    setFileError(null);
    setTouched({});
    setSubmitted(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const setField = (name) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((p) => ({ ...p, [name]: value }));
  };
  const blur = (name) => () => setTouched((p) => ({ ...p, [name]: true }));

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    let next = [...files];
    let err = null;
    for (const f of picked) {
      if (f.size > MAX_SIZE) {
        err = { key: "fileTooLarge", values: { name: f.name, maxSize: 10 } };
        continue;
      }
      if (next.length >= MAX_FILES) {
        err = { key: "maxFilesReached", values: { count: MAX_FILES } };
        break;
      }
      next.push(f);
    }
    setFiles(next);
    setFileError(err);
  };

  const removeFile = (i) => {
    setFiles((p) => p.filter((_, idx) => idx !== i));
    setFileError(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    const lines = [
      "*New Support Request*",
      "",
      `*Name:* ${values.fullName.trim()}`,
      `*Phone:* ${values.phone.trim()}`,
      `*Email:* ${values.email.trim()}`,
      `*I want to:* ${HELP_MESSAGE_LABELS[values.helpType]}`,
      `*Message:* ${values.message.trim()}`,
      `*Preferred contact:* ${CONTACT_MESSAGE_LABELS[values.contactMethod]}`,
    ];
    if (files.length)
      lines.push(
        `*Documents (will send separately):* ${files.map((f) => f.name).join(", ")}`,
      );

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    handleClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm qc-backdrop-in sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && handleClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#f3eeeb] shadow-2xl qc-modal-in"
      >
        {/* ===== Header (sirf yeh fixed rehta hai) ===== */}
        <div className="relative flex shrink-0 items-center gap-4 bg-gradient-to-br from-[#7c2a3a] via-[#6e3d36] to-[#5e3d33] px-5 py-5 text-white sm:px-8">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/90 text-[#762638]">
            <HandHeart size={24} />
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id="support-modal-title"
              className={`${serif} text-2xl font-bold leading-tight sm:text-[28px]`}
            >
              {t("supportForm.title")}
            </h2>
            <p className="mt-0.5 text-sm text-white/85">
              {t("supportForm.subtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t("supportForm.close")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 transition-all duration-200 hover:scale-105 hover:bg-white/30 active:scale-95 focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* ===== Scrollable body: form + Cancel/Submit sab is ke andar scroll hote hain ===== */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-4 p-4 sm:p-6">
            {/* Personal information */}
            <SectionCard icon={User} title={t("supportForm.sections.personalInformation")}>
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <Field label={t("supportForm.fields.fullName")} required error={translateError(showError("fullName"))}>
                  <div className="relative">
                    <User
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8a87] rtl:left-auto rtl:right-3.5"
                    />
                    <input
                      type="text"
                      value={values.fullName}
                      onChange={setField("fullName")}
                      onBlur={blur("fullName")}
                      placeholder={t("supportForm.placeholders.fullName")}
                      className={`${inputBase} h-12 pl-11 pr-4 rtl:pl-4 rtl:pr-11 ${showError("fullName") ? errStyle : okStyle}`}
                    />
                  </div>
                </Field>

                <Field
                  label={t("supportForm.fields.phone")}
                  required
                  error={translateError(showError("phone"))}
                >
                  <div className="relative">
                    <Phone
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8a87] rtl:left-auto rtl:right-3.5"
                    />
                    <input
                      type="tel"
                      dir="ltr"
                      value={values.phone}
                      onChange={setField("phone")}
                      onBlur={blur("phone")}
                      placeholder="+974 XXXX XXXX"
                      className={`${inputBase} font-ltr h-12 pl-11 pr-4 rtl:pl-4 rtl:pr-11 ${showError("phone") ? errStyle : okStyle}`}
                    />
                  </div>
                </Field>

                <div className="sm:col-span-2">
                  <Field label={t("supportForm.fields.email")} required error={translateError(showError("email"))}>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8a87] rtl:left-auto rtl:right-3.5"
                      />
                      <input
                        type="email"
                        dir="ltr"
                        value={values.email}
                        onChange={setField("email")}
                        onBlur={blur("email")}
                        placeholder={t("supportForm.placeholders.email")}
                        className={`${inputBase} font-ltr h-12 pl-11 pr-4 rtl:pl-4 rtl:pr-11 ${showError("email") ? errStyle : okStyle}`}
                      />
                    </div>
                  </Field>
                </div>
              </div>
            </SectionCard>

            {/* How would you like to help */}
            <SectionCard icon={Heart} title={t("supportForm.sections.help")}>
              <Field label={t("supportForm.fields.helpType")} required error={translateError(showError("helpType"))}>
                <select
                  value={values.helpType}
                  onChange={setField("helpType")}
                  onBlur={blur("helpType")}
                  className={`${inputBase} h-12 px-4 ${showError("helpType") ? errStyle : okStyle}`}
                >
                  <option value="">{t("supportForm.fields.helpType")}</option>
                  {HELP_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {t(`supportForm.help.${o}`)}
                    </option>
                  ))}
                </select>
              </Field>
            </SectionCard>

            {/* Your message */}
            <SectionCard icon={Info} title={t("supportForm.sections.message")}>
              <div className="space-y-4">
                <Field
                  label={t("supportForm.fields.message")}
                  required
                  error={translateError(showError("message"))}
                >
                  <textarea
                    rows={4}
                    value={values.message}
                    onChange={setField("message")}
                    onBlur={blur("message")}
                    placeholder={t("supportForm.fields.message")}
                    className={`${inputBase} resize-none px-4 py-3 ${showError("message") ? errStyle : okStyle}`}
                  />
                </Field>

                <Field label={t("supportForm.fields.uploadDocuments")} error={fileError ? t(`supportForm.errors.${fileError.key}`, fileError.values) : ""}>
                  <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-[#cfc4c0] px-4 py-7 text-center">
                    <UploadCloud size={28} className="text-[#6b5551]" />
                    <p className="mt-2 text-sm text-[#4a2c2c]">
                      {t("supportForm.uploadHint")}
                    </p>
                    <p className="mt-1 text-xs text-[#9b8a87]">
                      {t("supportForm.maxFileSize", { maxSize: 10 })}{" "}
                      {t("supportForm.maxFiles", { count: MAX_FILES })}
                    </p>
                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#ebe3e0] px-5 py-2.5 text-sm font-medium text-[#762638] transition hover:bg-[#e2d7d3]">
                      <FileText size={16} />
                      {t("supportForm.chooseFiles")}
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,image/*"
                        onChange={handleFiles}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((f, i) => (
                        <li
                          key={`${f.name}-${i}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-[#ece4e0] bg-[#faf7f6] px-3 py-2 text-sm text-[#4a2c2c]"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <FileText
                              size={16}
                              className="shrink-0 text-[#762638]"
                            />
                            <span className="truncate">{f.name}</span>
                            <span className="shrink-0 text-xs text-[#9b8a87]">
                              {(f.size / 1024 / 1024).toFixed(2)} MB
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(i)}
                            aria-label={t("supportForm.removeFile", { name: f.name })}
                            className="flex h-10 w-10 shrink-0 items-center justify-center text-[#9b8a87] transition hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Field>
              </div>
            </SectionCard>

            {/* Contact preference */}
            <SectionCard icon={Phone} title={t("supportForm.sections.contactPreference")}>
              <Field
                label={t("supportForm.fields.contactMethod")}
                required
                error={translateError(showError("contactMethod"))}
              >
                <select
                  value={values.contactMethod}
                  onChange={setField("contactMethod")}
                  onBlur={blur("contactMethod")}
                  className={`${inputBase} h-12 px-4 ${showError("contactMethod") ? errStyle : okStyle}`}
                >
                  <option value="">{t("supportForm.fields.contactMethod")}</option>
                  {CONTACT_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {t(`supportForm.contactMethods.${o}`)}
                    </option>
                  ))}
                </select>
              </Field>
            </SectionCard>

            {/* Consent */}
            <SectionCard icon={Shield} title={t("supportForm.sections.consentAgreement")} tinted>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#4a2c2c]">
                <input
                  type="checkbox"
                  checked={values.consent}
                  onChange={setField("consent")}
                  onBlur={blur("consent")}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#762638]"
                />
                <span>
                  {t("supportForm.consent")}
                </span>
              </label>
              {showError("consent") && (
                <p className="mt-2 flex items-center gap-1.5 ps-7 text-[13px] text-red-600">
                  <CircleAlert size={14} className="shrink-0" />
                  {translateError(showError("consent"))}
                </p>
              )}
              <p className="mt-3 flex items-center gap-2 ps-7 text-xs text-[#8a7774]">
                <Scale size={14} />
                {t("supportForm.confidentialNote")}
              </p>
            </SectionCard>

            {/* ===== Cancel / Submit: form ke sath scroll hote hain, sabse neeche ===== */}
            <div className="flex flex-col-reverse items-stretch gap-3 pb-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-[#8a7774] sm:text-sm">
                <CalendarDays size={16} />
                {t("supportForm.responseTime")}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-[#e0d6d2] bg-white px-5 py-2 text-sm font-medium text-[#4a2c2c] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#762638]/50 sm:flex-none"
                >
                  <X size={16} />
                  {t("supportForm.cancel")}
                </button>
                <button
                  type="submit"
                  className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#762638] px-6 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#611f2e] active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 sm:flex-none"
                >
                  <Send size={16} className="rtl:-scale-x-100" />
                  {t("supportForm.submit")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>,
    document.body,
  );
}