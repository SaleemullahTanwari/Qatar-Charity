// import { useState } from 'react';
// import { Search, ChevronDown } from 'lucide-react';
// import { useTranslation } from 'react-i18next';

// const donationsData = [
//   { id: 'TXN-1001', donor: 'Qatar Airways', campaign: 'Education for All', amount: '500,000 QAR', method: 'Bank Transfer', date: '30-Aug-2025', status: 'Completed' },
//   { id: 'TXN-1002', donor: 'Mohammed Abdullah', campaign: 'Orphan Support', amount: '10,000 QAR', method: 'Credit Card', date: '28-Aug-2025', status: 'Pending' },
//   { id: 'TXN-1003', donor: 'Vodafone Qatar', campaign: 'Healthcare Aid', amount: '1,200,000 QAR', method: 'Mobile Wallet', date: '15-Aug-2025', status: 'Completed' },
//   { id: 'TXN-1004', donor: 'Fatima Zahra', campaign: 'Food Distribution', amount: '2,000 QAR', method: 'Debit Card', date: '01-Sep-2025', status: 'Failed' },
// ];

// const statusOptions = ['All', 'Completed', 'Pending', 'Failed'];
// const methodOptions = ['All', ...new Set(donationsData.map((d) => d.method))];

// const headers = ['Txn ID', 'Donor Name', 'Campaign', 'Amount', 'Payment Method', 'Date', 'Status'];

// const filterButtons = [
//   { key: 'completed', status: 'Completed', color: 'bg-[#1F5CFF] hover:bg-[#1749CC] ring-[#1F5CFF]' },
//   { key: 'pending', status: 'Pending', color: 'bg-[#EFB300] hover:bg-[#CC9800] ring-[#EFB300]' },
//   { key: 'failed', status: 'Failed', color: 'bg-[#EE1111] hover:bg-[#C70D0D] ring-[#EE1111]' },
// ];

// function FilterSelect({ label, value, onChange, options }) {
//   const { t } = useTranslation('dashboard')

//   return (
//     <div className="relative w-full md:w-[220px]">
//       <select
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="appearance-none w-full bg-white border border-gray-200 h-11 rounded-lg pl-4 pr-10 text-[15px] text-[#19334F] focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 cursor-pointer rtl:pl-10 rtl:pr-4"
//       >
//         {options.map((opt) => (
//           <option key={opt} value={opt}>
//             {t(`filters.${label}`, label)}: {t(`values.${opt}`, t(`labels.${opt}`, opt))}
//           </option>
//         ))}
//       </select>
//       <ChevronDown
//         size={18}
//         className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#19334F] rtl:right-auto rtl:left-3.5"
//       />
//     </div>
//   );
// }

// export default function Donations() {
//   const { t } = useTranslation('dashboard')
//   const [search, setSearch] = useState('');
//   const [status, setStatus] = useState('All');
//   const [method, setMethod] = useState('All');

//   const q = search.trim().toLowerCase();

//   const filteredDonations = donationsData.filter((d) => {
//     const matchesSearch =
//       !q ||
//       d.donor.toLowerCase().includes(q) ||
//       d.campaign.toLowerCase().includes(q) ||
//       d.id.toLowerCase().includes(q);
//     const matchesStatus = status === 'All' || d.status === status;
//     const matchesMethod = method === 'All' || d.method === method;
//     return matchesSearch && matchesStatus && matchesMethod;
//   });

//   // Button dabane par us status ka filter lagta hai; wahi button dobara dabane par hat jata hai
//   const toggleStatus = (value) =>
//     setStatus((prev) => (prev === value ? 'All' : value));

//   return (
//     <div className="w-full pb-10">
//       {/* PAGE HEADING */}
//       <div className="mb-7">
//         <h2 className="text-[26px] md:text-[28px] font-bold text-[#5A4030]">
//           {t('navigation.donations')}
//         </h2>
//       </div>

//       {/* DONATION TRANSACTIONS */}
//       <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
//         <h3 className="text-[18px] md:text-[20px] font-semibold text-[#5A4030] mb-5">
//           {t('donations.title')}
//         </h3>

//         {/* SEARCH + DROPDOWNS + COUNT */}
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative w-full md:w-[340px]">
//             <Search
//               size={18}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 rtl:left-auto rtl:right-3.5"
//             />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t('placeholders.donationSearch')}
//               className="w-full bg-white border border-gray-200 h-11 rounded-lg pl-10 pr-4 text-[15px] text-[#19334F] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 rtl:pl-4 rtl:pr-10"
//             />
//           </div>

//           <FilterSelect label="Status" value={status} onChange={setStatus} options={statusOptions} />
//           <FilterSelect label="Payment Method" value={method} onChange={setMethod} options={methodOptions} />

//           {/* "Showing" alag line par, right side */}
//           <p className="w-full md:text-right md:pr-4 text-[15px] text-slate-500">
//             {t('common.showingCount', { shown: filteredDonations.length, total: donationsData.length })}
//           </p>
//         </div>

//         {/* FILTER BUTTONS */}
//         <div className="flex flex-wrap items-center gap-3 mt-4 mb-5">
//           {filterButtons.map((btn) => (
//             <button
//               key={btn.key}
//               type="button"
//               onClick={() => toggleStatus(btn.status)}
//               className={`${btn.color} inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium leading-snug text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60 sm:px-5 sm:text-[15px] ${
//                 status === btn.status ? 'ring-2 ring-offset-2' : ''
//               }`}
//             >
//               {t(`donations.filterButtons.${btn.key}`)}
//             </button>
//           ))}
//         </div>

//         {/* TABLE */}
//         <div className="w-full overflow-x-auto rounded-2xl border border-slate-100">
//           <table className="w-full min-w-[640px] border-collapse">
//             <thead>
//               <tr className="bg-[#762F35] text-white">
//                 {headers.map((h) => (
//                   <th
//                     key={h}
//                     className="whitespace-nowrap px-4 py-3 text-center text-sm font-semibold sm:px-6 sm:py-4 sm:text-[15px]"
//                   >
//                     {t(`labels.${h}`, h)}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody className="text-[#19334F] text-[15px] text-left">
//               {filteredDonations.map((row, index) => (
//                 <tr
//                   key={row.id}
//                   className={`border-b border-black ${
//                     index % 2 === 0 ? 'bg-[#F2EDEA]' : 'bg-white'
//                   }`}
//                 >
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.id}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.donor}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.campaign}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.amount}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{t(`values.${row.method}`, row.method)}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.date}</td>
//                   <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{t(`values.${row.status}`, row.status)}</td>
//                 </tr>
//               ))}

//               {filteredDonations.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan="7"
//                     className="text-center py-10 text-slate-500 border-b border-black"
//                   >
//                     {t('donations.noDonations')}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }








import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, ChevronDown, Plus, Trash2, X, TriangleAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const STORAGE_KEY = 'donations-data';

const initialDonations = [
  { id: 'TXN-1001', donor: 'Qatar Airways', campaign: 'Education for All', amount: '500,000 QAR', method: 'Bank Transfer', date: '30-Aug-2025', status: 'Completed' },
  { id: 'TXN-1002', donor: 'Mohammed Abdullah', campaign: 'Orphan Support', amount: '10,000 QAR', method: 'Credit Card', date: '28-Aug-2025', status: 'Pending' },
  { id: 'TXN-1003', donor: 'Vodafone Qatar', campaign: 'Healthcare Aid', amount: '1,200,000 QAR', method: 'Mobile Wallet', date: '15-Aug-2025', status: 'Completed' },
  { id: 'TXN-1004', donor: 'Fatima Zahra', campaign: 'Food Distribution', amount: '2,000 QAR', method: 'Debit Card', date: '01-Sep-2025', status: 'Failed' },
];

const statusOptions = ['All', 'Completed', 'Pending', 'Failed'];
const formStatusOptions = ['Completed', 'Pending', 'Failed'];
const formMethodOptions = ['Bank Transfer', 'Credit Card', 'Debit Card', 'Mobile Wallet', 'Cash'];

const headers = ['Txn ID', 'Donor Name', 'Campaign', 'Amount', 'Payment Method', 'Date', 'Status'];

const filterButtons = [
  { key: 'completed', status: 'Completed', color: 'bg-[#1F5CFF] hover:bg-[#1749CC] ring-[#1F5CFF]' },
  { key: 'pending', status: 'Pending', color: 'bg-[#EFB300] hover:bg-[#CC9800] ring-[#EFB300]' },
  { key: 'failed', status: 'Failed', color: 'bg-[#EE1111] hover:bg-[#C70D0D] ring-[#EE1111]' },
];

const statusStyles = {
  Completed: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
  Pending: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  Failed: 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-200',
};

function StatusBadge({ status, translate }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status] || 'bg-slate-100 text-slate-700'}`}>
      {translate(status)}
    </span>
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ---------- helpers ---------- */

function loadDonations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return initialDonations;
}

// "2025-08-30" -> "30-Aug-2025"
function formatDate(value) {
  const [y, m, d] = value.split('-');
  return `${d}-${MONTHS[Number(m) - 1]}-${y}`;
}

function formatDisplayDate(value, locale) {
  let year;
  let month;
  let day;
  const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (isoDate) {
    [, year, month, day] = isoDate;
  } else {
    const legacyDate = /^(\d{2})-([A-Za-z]{3})-(\d{4})$/.exec(value);
    if (!legacyDate) return value;
    const monthIndex = MONTHS.indexOf(legacyDate[2]);
    if (monthIndex < 0) return value;
    [, day, , year] = legacyDate;
    month = String(monthIndex + 1).padStart(2, '0');
  }
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatDisplayAmount(value, locale, currencyLabel) {
  const amount = Number(String(value).replace(/[^\d.-]/g, ''));
  if (!Number.isFinite(amount)) return value;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount)} ${currencyLabel}`;
}

function todayValue() {
  const n = new Date();
  const mm = String(n.getMonth() + 1).padStart(2, '0');
  const dd = String(n.getDate()).padStart(2, '0');
  return `${n.getFullYear()}-${mm}-${dd}`;
}

function nextId(list) {
  const max = list.reduce((acc, d) => {
    const num = parseInt(String(d.id).replace(/\D/g, ''), 10);
    return Number.isNaN(num) ? acc : Math.max(acc, num);
  }, 1000);
  return `TXN-${max + 1}`;
}

/* ---------- filter dropdown ---------- */

function FilterSelect({ label, value, onChange, options }) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="relative w-full sm:w-auto sm:min-w-[180px] md:w-[220px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-4 pr-10 text-base text-[#19334F] transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#762F35] focus:outline-none focus:ring-2 focus:ring-[#762F35]/20 sm:text-sm rtl:pl-10 rtl:pr-4"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {t(`filters.${label}`)}: {t(`values.${opt}`)}
          </option>
        ))}
      </select>
      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#19334F] rtl:right-auto rtl:left-3.5"
      />
    </div>
  );
}

/* ---------- modal shell ---------- */

function ModalShell({ title, onClose, children, maxWidth = 'max-w-lg' }) {
  const { t } = useTranslation('dashboard');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm qc-backdrop-in sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div className={`flex max-h-[92dvh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl bg-white shadow-2xl qc-modal-in`}>
        <div className="flex items-center justify-between bg-[#762F35] px-5 py-4 text-white">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 transition hover:bg-white/25"
          >
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- add donation modal ---------- */

const inputCls =
  'h-10 w-full rounded-lg border bg-white px-3.5 text-base text-[#19334F] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#762F35] focus:outline-none focus:ring-2 focus:ring-[#762F35]/20 sm:text-sm';

function FormField({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-[#5A4030]">{label}</label>
      {children}
      {error && <p className="mt-1 text-[13px] text-red-600">{error}</p>}
    </div>
  );
}

function AddDonationModal({ nextTxnId, campaigns, onClose, onSave }) {
  const { t } = useTranslation('dashboard');
  const [form, setForm] = useState({
    donor: '',
    campaign: '',
    amount: '',
    method: '',
    date: todayValue(),
    status: 'Completed',
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (name) => (e) => setForm((p) => ({ ...p, [name]: e.target.value }));

  const errors = {};
  if (!form.donor.trim()) errors.donor = t('donations.errors.donor');
  if (!form.campaign.trim()) errors.campaign = t('donations.errors.campaign');
  if (!form.amount || Number(form.amount) <= 0)
    errors.amount = t('donations.errors.amount');
  if (!form.method) errors.method = t('donations.errors.method');
  if (!form.date) errors.date = t('donations.errors.date');

  const err = (name) => (submitted ? errors[name] : '');
  const border = (name) => (err(name) ? 'border-red-300 bg-red-50' : 'border-gray-200');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    onSave({
      id: nextTxnId,
      donor: form.donor.trim(),
      campaign: form.campaign.trim(),
      amount: `${Number(form.amount).toLocaleString('en-US')} QAR`,
      method: form.method,
      date: formatDate(form.date),
      status: form.status,
    });
  };

  return (
    <ModalShell title={t('donations.addTitle')} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5">
        <FormField label={t('donations.form.txnId')}>
          <input type="text" dir="ltr" value={nextTxnId} readOnly className={`${inputCls} font-ltr border-gray-200 bg-slate-50 text-slate-500`} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t('labels.Donor Name')} error={err('donor')}>
            <input
              type="text"
              value={form.donor}
              onChange={set('donor')}
              placeholder={t('donations.form.donorPlaceholder')}
              className={`${inputCls} ${border('donor')}`}
            />
          </FormField>

          <FormField label={t('labels.Campaign')} error={err('campaign')}>
            <input
              type="text"
              list="campaign-list"
              value={form.campaign}
              onChange={set('campaign')}
              placeholder={t('donations.form.campaignPlaceholder')}
              className={`${inputCls} ${border('campaign')}`}
            />
            <datalist id="campaign-list">
              {campaigns.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </FormField>

          <FormField label={t('donations.form.amount')} error={err('amount')}>
            <input
              type="number"
              min="1"
              step="any"
              value={form.amount}
              onChange={set('amount')}
              placeholder="0"
              className={`${inputCls} ${border('amount')}`}
            />
          </FormField>

          <FormField label={t('labels.Payment Method')} error={err('method')}>
            <select value={form.method} onChange={set('method')} className={`${inputCls} ${border('method')} cursor-pointer`}>
              <option value="">{t('donations.form.selectMethod')}</option>
              {formMethodOptions.map((m) => (
                <option key={m} value={m}>
                  {t(`values.${m}`)}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label={t('labels.Date')} error={err('date')}>
            <input type="date" value={form.date} onChange={set('date')} className={`${inputCls} ${border('date')}`} />
          </FormField>

          <FormField label={t('labels.Status')}>
            <select value={form.status} onChange={set('status')} className={`${inputCls} border-gray-200 cursor-pointer`}>
              {formStatusOptions.map((s) => (
                <option key={s} value={s}>
                  {t(`values.${s}`)}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-[#19334F] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 active:scale-95"
          >
            {t('common.cancel')}
          </button>
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#762F35] px-6 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#5f252b] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#762F35]/60 focus-visible:ring-offset-2"
          >
            {t('donations.addButton')}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* ---------- remove confirm modal ---------- */

function ConfirmDeleteModal({ row, onClose, onConfirm }) {
  const { t, i18n } = useTranslation('dashboard');
  const activeLanguage = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  const locale = activeLanguage === 'ur' ? 'ur-QA' : 'en-QA';

  return (
    <ModalShell title={t('donations.removeTitle')} onClose={onClose} maxWidth="max-w-md">
      <div className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <TriangleAlert size={20} />
          </span>
          <p className="text-[15px] leading-relaxed text-[#19334F]">
            {t('donations.removeConfirm')}
            <span className="mt-2 block rounded-lg bg-[#F2EDEA] px-3 py-2 text-sm">
              <strong>{row.id}</strong> · {row.donor} · {formatDisplayAmount(row.amount, locale, t('common.currencyQAR'))}
            </span>
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-[#19334F] transition hover:bg-gray-50"
          >
            {t('common.cancel')}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#EE1111] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C70D0D]"
          >
            {t('donations.remove')}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

/* ---------- page ---------- */

export default function Donations() {
  const { t, i18n } = useTranslation('dashboard');
  const activeLanguage = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  const locale = activeLanguage === 'ur' ? 'ur-QA' : 'en-QA';
  const [donations, setDonations] = useState(loadDonations);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [method, setMethod] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  // Har change par localStorage mein save
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
    } catch {
      /* ignore */
    }
  }, [donations]);

  const methodOptions = useMemo(
    () => ['All', ...new Set(donations.map((d) => d.method))],
    [donations],
  );
  const campaignOptions = useMemo(
    () => [...new Set(donations.map((d) => d.campaign))],
    [donations],
  );

  // Agar kisi method ki saari entries remove ho jayen to filter reset
  useEffect(() => {
    if (method !== 'All' && !methodOptions.includes(method)) setMethod('All');
  }, [methodOptions, method]);

  const q = search.trim().toLowerCase();

  const filteredDonations = donations.filter((d) => {
    const matchesSearch =
      !q ||
      d.donor.toLowerCase().includes(q) ||
      d.campaign.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q);
    const matchesStatus = status === 'All' || d.status === status;
    const matchesMethod = method === 'All' || d.method === method;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  // Button dabane par us status ka filter lagta hai; wahi button dobara dabane par hat jata hai
  const toggleStatus = (value) =>
    setStatus((prev) => (prev === value ? 'All' : value));

  const handleAdd = (row) => {
    setDonations((prev) => [row, ...prev]);
    setAddOpen(false);
  };

  const handleRemove = () => {
    setDonations((prev) => prev.filter((d) => d.id !== toDelete.id));
    setToDelete(null);
  };

  const cellCls = 'whitespace-nowrap px-3 py-2.5 text-[13px] tabular-nums sm:px-4 sm:py-3 sm:text-sm';

  return (
    <div className="w-full pb-10">
      {/* PAGE HEADING */}
      <div className="mb-5">
        <h2 data-aos="fade-down" className="text-2xl font-bold text-[#5A4030]">
          {t('navigation.donations')}
        </h2>
      </div>

      {/* DONATION TRANSACTIONS */}
      <div data-aos="fade-up" className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-[18px] md:text-[20px] font-semibold text-[#5A4030]">
            {t('donations.title')}
          </h3>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#762F35] px-4 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-[#762F35]/60 focus-visible:ring-offset-2 sm:w-auto"
          >
            <Plus size={18} />
            {t('donations.addButton')}
          </button>
        </div>

        {/* SEARCH + DROPDOWNS + COUNT */}
        <div className="flex flex-col items-stretch gap-3 sm:grid sm:grid-cols-2 md:flex md:flex-row md:flex-wrap md:items-center">
          <div className="relative w-full sm:col-span-2 sm:max-w-[340px] md:flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 rtl:left-auto rtl:right-3.5"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('placeholders.donationSearch')}
              className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-base text-[#19334F] placeholder:text-slate-500 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#762F35] focus:outline-none focus:ring-2 focus:ring-[#762F35]/20 sm:text-sm rtl:pl-4 rtl:pr-10"
            />
          </div>

          <FilterSelect label="Status" value={status} onChange={setStatus} options={statusOptions} />
          <FilterSelect label="Payment Method" value={method} onChange={setMethod} options={methodOptions} />

          {/* "Showing" alag line par, right side */}
          <p className="w-full md:text-right md:pr-4 text-[15px] text-slate-500">
            {t('common.showingCount', { shown: filteredDonations.length, total: donations.length })}
          </p>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap items-center gap-3 mt-4 mb-5">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => toggleStatus(btn.status)}
              className={`${btn.color} inline-flex h-10 w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-medium leading-snug text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60 sm:w-auto ${
                status === btn.status ? 'ring-2 ring-offset-2' : ''
              }`}
            >
              {t(`donations.filterButtons.${btn.key}`)}
            </button>
          ))}
        </div>

        {/* MOBILE CARDS */}
        <div className="mt-5 grid gap-3 sm:hidden">
          {filteredDonations.map((row) => (
            <article key={row.id} className="qc-row-in rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#19334F]">{row.donor}</p>
                  <p dir="ltr" className="font-ltr mt-0.5 text-xs text-slate-500">{row.id}</p>
                </div>
                <StatusBadge status={row.status} translate={(value) => t(`values.${value}`)} />
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div><dt className="text-slate-500">{t('labels.Campaign')}</dt><dd className="mt-0.5 truncate font-medium text-[#19334F]">{row.campaign}</dd></div>
                <div><dt className="text-slate-500">{t('donations.form.amount')}</dt><dd className="mt-0.5 font-medium tabular-nums text-[#19334F]">{formatDisplayAmount(row.amount, locale, t('common.currencyQAR'))}</dd></div>
                <div><dt className="text-slate-500">{t('labels.Payment Method')}</dt><dd className="mt-0.5 font-medium text-[#19334F]">{t(`values.${row.method}`)}</dd></div>
                <div><dt className="text-slate-500">{t('labels.Date')}</dt><dd className="mt-0.5 font-medium text-[#19334F]">{formatDisplayDate(row.date, locale)}</dd></div>
              </dl>
              <button type="button" onClick={() => setToDelete(row)} className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-red-200 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 active:scale-95">
                <Trash2 size={16} /> {t('donations.remove')}
              </button>
            </article>
          ))}
        </div>

        {/* TABLE */}
        <div className="hidden max-h-[520px] w-full overflow-auto rounded-xl border border-slate-200 shadow-sm sm:block">
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr className="bg-[#762F35] text-white">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="sticky top-0 z-10 whitespace-nowrap bg-[#762F35] px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide sm:px-4 sm:text-[13px]"
                  >
                    {t(`labels.${h}`)}
                  </th>
                ))}
                <th className="sticky top-0 z-10 whitespace-nowrap bg-[#762F35] px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide sm:px-4 sm:text-[13px]">
                  {t('labels.Actions')}
                </th>
              </tr>
            </thead>

            <tbody className="text-left text-[13px] text-[#19334F] sm:text-sm">
              {filteredDonations.map((row, index) => (
                <tr
                  key={row.id}
                  className={`qc-row-in border-b border-slate-200 transition-colors duration-200 ${
                    index % 2 === 0 ? 'bg-[#F2EDEA]' : 'bg-white'
                  }`}
                >
                  <td dir="ltr" className={`${cellCls} font-ltr`}>{row.id}</td>
                  <td className={cellCls}>{row.donor}</td>
                  <td className={cellCls}>{row.campaign}</td>
                  <td className={cellCls}>{formatDisplayAmount(row.amount, locale, t('common.currencyQAR'))}</td>
                  <td className={cellCls}>{t(`values.${row.method}`)}</td>
                  <td className={cellCls}>{formatDisplayDate(row.date, locale)}</td>
                  <td className={cellCls}><StatusBadge status={row.status} translate={(value) => t(`values.${value}`)} /></td>
                  <td className={`${cellCls} text-center`}>
                    <button
                      type="button"
                      onClick={() => setToDelete(row)}
                      aria-label={`${t('donations.remove')} ${row.id}`}
                      title={t('donations.remove')}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-600 transition-all duration-200 hover:scale-105 hover:bg-red-50 active:scale-95"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredDonations.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="border-b border-slate-200 py-10 text-center text-slate-500"
                  >
                    {t('donations.noDonations')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODALS */}
      {addOpen && (
        <AddDonationModal
          nextTxnId={nextId(donations)}
          campaigns={campaignOptions}
          onClose={() => setAddOpen(false)}
          onSave={handleAdd}
        />
      )}

      {toDelete && (
        <ConfirmDeleteModal
          row={toDelete}
          onClose={() => setToDelete(null)}
          onConfirm={handleRemove}
        />
      )}
    </div>
  );
}