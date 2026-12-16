// import React, { useState } from 'react';
// import {
//   PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
//   ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
// } from './DashboardUI';

// const campaigns = [
//   { name: 'Health Aid', category: 'Medical', goal: '$50,000', raised: '$25,000', status: 'Approved' },
//   { name: 'Education Fund', category: 'Education', goal: '$40,000', raised: '$18,500', status: 'Pending' },
// ];

// const columns = [
//   { key: 'name', label: 'Campaign' },
//   { key: 'category', label: 'Category' },
//   { key: 'goal', label: 'Goal' },
//   { key: 'raised', label: 'Raised' },
//   { key: 'status', label: 'Status' },
// ];

// export default function ManageCampaigns() {
//   const [search, setSearch] = useState('');
//   const [status, setStatus] = useState('All');
//   const [category, setCategory] = useState('All');

//   const rows = campaigns.filter(
//     (c) =>
//       matchesSearch(c, ['name', 'category', 'status'], search) &&
//       (status === 'All' || c.status === status) &&
//       (category === 'All' || c.category === category)
//   );

//   return (
//     <div className="w-full pb-10">
//       <PageTitle>Manage Campaigns</PageTitle>

//       <div className="mb-8">
//         <ActionButton color="maroon">Create Campaign</ActionButton>
//       </div>

//       <Card>
//         <CardTitle>Existing Campaigns</CardTitle>

//         <FilterBar>
//           <SearchBox value={search} onChange={setSearch} />
//           <FilterSelect label="Status" value={status} onChange={setStatus} options={withAll(campaigns.map((c) => c.status))} />
//           <FilterSelect label="Category" value={category} onChange={setCategory} options={withAll(campaigns.map((c) => c.category))} />
//           <ShowingCount shown={rows.length} total={campaigns.length} />
//         </FilterBar>

//         <div className="mt-5">
//           <DataTable columns={columns} rows={rows} rowKey="name" textClass="text-[#4A3A31]" />
//         </div>
//       </Card>
//     </div>
//   );
// }











import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Trash2, TriangleAlert, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
  ShowingCount, withAll,
} from './DashboardUI';

const STORAGE_KEY = 'campaigns-data';

const initialCampaigns = [
  { id: 1, name: 'Health Aid', category: 'Medical', goal: 50000, raised: 25000, status: 'Approved' },
  { id: 2, name: 'Education Fund', category: 'Education', goal: 40000, raised: 18500, status: 'Pending' },
];

const categoryOptions = [
  'Medical',
  'Education',
  'Food Relief',
  'Orphan Support',
  'Emergency Relief',
  'Water & Sanitation',
];

const headers = ['Campaign', 'Category', 'Goal', 'Raised', 'Status', 'Actions'];

const money = (n, locale) => `$${Number(n).toLocaleString(locale)}`;

function StatusBadge({ status }) {
  const { t } = useTranslation('dashboard');
  const styles = status === 'Approved'
    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200'
    : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200';
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>{t(`values.${status}`)}</span>;
}

function loadCampaigns() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return initialCampaigns;
}

/* ---------- remove confirm modal ---------- */

function ConfirmDeleteModal({ campaign, onClose, onConfirm }) {
  const { t, i18n } = useTranslation('dashboard');
  const language = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  const locale = language === 'ur' ? 'ur-QA' : 'en-QA';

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
      <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl qc-modal-in">
        <div className="flex items-center justify-between bg-[#762F35] px-5 py-4 text-white">
          <h3 className="text-lg font-semibold">{t('campaigns.removeTitle')}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('campaigns.close')}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 transition hover:bg-white/25"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
              <TriangleAlert size={20} />
            </span>
            <p className="text-[15px] leading-relaxed text-[#4A3A31]">
              {t('campaigns.removeConfirm')}
              <span className="mt-2 block rounded-lg bg-[#F2EDEA] px-3 py-2 text-sm">
                <strong>{campaign.name}</strong> · {t(`campaigns.categories.${campaign.category}`)} · {money(campaign.goal, locale)}
              </span>
            </p>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-[#4A3A31] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 active:scale-95"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="h-10 rounded-lg bg-[#EE1111] px-6 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#C70D0D] active:scale-95"
            >
              {t('campaigns.remove')}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- page ---------- */

const inputCls =
  'h-10 w-full rounded-lg border bg-white px-4 text-base text-[#19334F] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#762F35] focus:outline-none focus:ring-2 focus:ring-[#762F35]/20 sm:text-sm';

export default function ManageCampaigns() {
  const { t, i18n } = useTranslation('dashboard');
  const language = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  const locale = language === 'ur' ? 'ur-QA' : 'en-QA';
  const [campaigns, setCampaigns] = useState(loadCampaigns);
  const [form, setForm] = useState({ name: '', category: categoryOptions[0], goal: '' });
  const [submitted, setSubmitted] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');

  // Har change par localStorage mein save
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
    } catch {
      /* ignore */
    }
  }, [campaigns]);

  const statusOptions = useMemo(() => withAll(campaigns.map((c) => c.status)), [campaigns]);
  const filterCategoryOptions = useMemo(() => withAll(campaigns.map((c) => c.category)), [campaigns]);

  // Agar filter wali entries remove ho jayen to filter reset
  useEffect(() => {
    if (status !== 'All' && !statusOptions.includes(status)) setStatus('All');
    if (category !== 'All' && !filterCategoryOptions.includes(category)) setCategory('All');
  }, [statusOptions, filterCategoryOptions, status, category]);

  const searchTerm = search.trim().toLocaleLowerCase();
  const rows = campaigns.filter(
    (c) =>
      (!searchTerm || [
        c.name,
        c.category,
        c.status,
        t(`campaigns.categories.${c.category}`),
        t(`values.${c.status}`),
      ].some((value) => String(value).toLocaleLowerCase().includes(searchTerm))) &&
      (status === 'All' || c.status === status) &&
      (category === 'All' || c.category === category),
  );

  /* ----- create ----- */
  const errors = {};
  if (!form.name.trim()) errors.name = 'nameRequired';
  if (!form.goal || Number(form.goal) <= 0) errors.goal = 'goalInvalid';

  const err = (key) => submitted && errors[key] ? t(`campaigns.errors.${errors[key]}`) : '';
  const border = (key) => (err(key) ? 'border-red-300 bg-red-50' : 'border-gray-200');

  const setField = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleCreate = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    const nextId = campaigns.reduce((m, c) => Math.max(m, c.id), 0) + 1;
    setCampaigns((prev) => [
      {
        id: nextId,
        name: form.name.trim(),
        category: form.category,
        goal: Number(form.goal),
        raised: 0,
        status: 'Pending',
      },
      ...prev,
    ]);
    setForm({ name: '', category: categoryOptions[0], goal: '' });
    setSubmitted(false);
  };

  /* ----- remove ----- */
  const handleRemove = () => {
    setCampaigns((prev) => prev.filter((c) => c.id !== toDelete.id));
    setToDelete(null);
  };

  const cellCls = 'whitespace-nowrap px-3 py-2.5 text-[13px] tabular-nums sm:px-4 sm:py-3 sm:text-sm';

  return (
    <div className="w-full pb-10">
      <PageTitle>{t('labels.Manage Campaigns')}</PageTitle>

      {/* ===== Create New Campaign ===== */}
      <Card delay="0">
        <CardTitle>{t('campaigns.createTitle')}</CardTitle>

        <form onSubmit={handleCreate} noValidate className="space-y-5">
          <div>
            <label htmlFor="campaign-name" className="mb-1.5 block text-sm font-semibold text-[#4A3A31]">
              {t('campaigns.fields.name')}
            </label>
            <input
              id="campaign-name"
              type="text"
              value={form.name}
              onChange={setField('name')}
              placeholder={t('campaigns.placeholders.name')}
              className={`${inputCls} ${border('name')}`}
            />
            {err('name') && <p className="mt-1 text-[13px] text-red-600">{err('name')}</p>}
          </div>

          <div>
            <label htmlFor="campaign-category" className="mb-1.5 block text-sm font-semibold text-[#4A3A31]">
              {t('campaigns.fields.category')}
            </label>
            <select
              id="campaign-category"
              value={form.category}
              onChange={setField('category')}
              className={`${inputCls} cursor-pointer border-gray-200`}
            >
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {t(`campaigns.categories.${c}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="campaign-goal" className="mb-1.5 block text-sm font-semibold text-[#4A3A31]">
              {t('campaigns.fields.goal')}
            </label>
            <input
              id="campaign-goal"
              type="number"
              min="1"
              step="any"
              value={form.goal}
              onChange={setField('goal')}
              placeholder={t('campaigns.placeholders.goal')}
              className={`${inputCls} ${border('goal')}`}
            />
            {err('goal') && <p className="mt-1 text-[13px] text-red-600">{err('goal')}</p>}
          </div>

          <button
            type="submit"
            className="h-10 w-full rounded-lg bg-[#762F35] px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#5f252b] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#762F35]/60 focus-visible:ring-offset-2 sm:w-auto"
          >
            {t('labels.Create Campaign')}
          </button>
        </form>
      </Card>

      {/* ===== Existing Campaigns ===== */}
      <div className="mt-5">
        <Card delay="100">
          <CardTitle>{t('labels.Existing Campaigns')}</CardTitle>

          <FilterBar>
            <SearchBox value={search} onChange={setSearch} />
            <FilterSelect label="Status" value={status} onChange={setStatus} options={statusOptions} />
            <FilterSelect label="Category" value={category} onChange={setCategory} options={filterCategoryOptions} getOptionLabel={(value) => value === 'All' ? t('values.All') : t(`campaigns.categories.${value}`)} />
            <ShowingCount shown={rows.length} total={campaigns.length} />
          </FilterBar>

          <div className="mt-5 grid gap-3 sm:hidden">
            {rows.map((row) => (
              <article key={row.id} className="qc-row-in rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 truncate text-sm font-semibold text-[#4A3A31]">{row.name}</p>
                  <StatusBadge status={row.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div><dt className="text-slate-500">{t('labels.Category')}</dt><dd className="mt-0.5 font-medium">{t(`campaigns.categories.${row.category}`)}</dd></div>
                  <div><dt className="text-slate-500">{t('labels.Goal')}</dt><dd className="mt-0.5 tabular-nums font-medium">{money(row.goal, locale)}</dd></div>
                  <div><dt className="text-slate-500">{t('labels.Raised')}</dt><dd className="mt-0.5 tabular-nums font-medium">{money(row.raised, locale)}</dd></div>
                </dl>
                <button type="button" onClick={() => setToDelete(row)} className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-red-200 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 active:scale-95">
                  <Trash2 size={16} /> {t('campaigns.remove')}
                </button>
              </article>
            ))}
          </div>

          <div className="mt-5 hidden max-h-[520px] w-full overflow-auto rounded-xl border border-slate-200 shadow-sm sm:block">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="bg-[#762F35] text-white">
                  {headers.map((h) => (
                    <th
                      key={h}
                      className="sticky top-0 z-10 whitespace-nowrap bg-[#762F35] px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide sm:px-4 sm:text-[13px] rtl:text-right"
                    >
                      {t(`labels.${h}`)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="text-[#4A3A31]">
                {rows.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`qc-row-in border-b border-slate-200 transition-colors duration-200 ${index % 2 === 0 ? 'bg-[#F2EDEA]' : 'bg-white'} hover:bg-[#E8DDD8]`}
                  >
                    <td className={cellCls}>{row.name}</td>
                    <td className={cellCls}>{t(`campaigns.categories.${row.category}`)}</td>
                    <td className={cellCls}>{money(row.goal, locale)}</td>
                    <td className={cellCls}>{money(row.raised, locale)}</td>
                    <td className={cellCls}><StatusBadge status={row.status} /></td>
                    <td className={cellCls}>
                      <button
                        type="button"
                        onClick={() => setToDelete(row)}
                        aria-label={t('campaigns.deleteCampaign', { name: row.name })}
                        title={t('campaigns.remove')}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-600 transition-all duration-200 hover:scale-105 hover:bg-red-50 active:scale-95"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan="6" className="border-b border-slate-200 py-10 text-center text-slate-500">
                      {t('campaigns.noCampaigns')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {toDelete && (
        <ConfirmDeleteModal
          campaign={toDelete}
          onClose={() => setToDelete(null)}
          onConfirm={handleRemove}
        />
      )}
    </div>
  );
}