import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// ---------- helpers ----------
export const withAll = (values) => ['All', ...new Set(values)];
const useDashboardText = () => {
  const { t } = useTranslation('dashboard');
  return (value) => typeof value === 'string' ? t(`labels.${value}`, value) : value;
};

export const matchesSearch = (row, fields, query) => {
  const q = query.trim().toLowerCase();
  return !q || fields.some((f) => String(row[f]).toLowerCase().includes(q));
};

// ---------- layout pieces ----------
export function PageTitle({ children }) {
  const text = useDashboardText();
  return (
    <h2 className="mb-5 text-2xl font-bold leading-tight tracking-tight text-[#5A4030] sm:mb-6 sm:text-[28px]">
      {text(children)}
    </h2>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div className={`min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5 lg:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = 'mb-6' }) {
  const text = useDashboardText();
  return (
    <h3 className={`text-lg font-semibold leading-snug text-[#5A4030] sm:text-xl ${className}`}>
      {text(children)}
    </h3>
  );
}

export function StatCard({ label, value }) {
  const text = useDashboardText();
  return (
    <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5">
      <p className="mb-1 text-sm text-slate-600">{text(label)}</p>
      <p className="break-words text-2xl font-bold leading-tight text-[#762F35]">{value}</p>
    </div>
  );
}

// ---------- filters ----------
export function SearchBox({ value, onChange, placeholder = 'Search...' }) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="relative w-full sm:max-w-[340px] sm:flex-1 md:flex-none">
      <Search
        size={18}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 rtl:left-auto rtl:right-3.5"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t(`placeholders.${placeholder}`, placeholder)}
        className="w-full bg-white border border-gray-200 h-11 rounded-lg pl-10 pr-4 text-[15px] text-[#19334F] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 rtl:pl-4 rtl:pr-10"
      />
    </div>
  );
}

export function FilterSelect({ label, value, onChange, options }) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="relative w-full md:w-[220px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full bg-white border border-gray-200 h-11 rounded-lg pl-4 pr-10 text-[15px] text-[#19334F] focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 cursor-pointer rtl:pl-10 rtl:pr-4"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {t(`filters.${label}`, label)}: {t(`values.${opt}`, t(`labels.${opt}`, opt))}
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

export function FilterBar({ children }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}

export function ShowingCount({ shown, total, className = 'xl:ml-4' }) {
  const { t } = useTranslation('dashboard');

  return (
    <p className={`text-sm text-slate-500 sm:text-[15px] ${className}`}>
      {t('common.showingCount', { shown, total })}
    </p>
  );
}

// ---------- buttons ----------
const buttonColors = {
  maroon: 'bg-[#762F35] hover:bg-[#5f252a]',
  green: 'bg-[#00A844] hover:bg-[#008A38]',
  blue: 'bg-[#1F5CFF] hover:bg-[#1749CC]',
  red: 'bg-[#EE1111] hover:bg-[#C70D0D]',
  yellow: 'bg-[#EAB308] hover:bg-[#CA8A04]',
};

export function ActionButton({ color = 'maroon', children, onClick, className = '', type = 'button' }) {
  const text = useDashboardText();
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${buttonColors[color]} inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium leading-snug text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60 sm:px-5 sm:text-[15px] ${className}`}
    >
      {text(children)}
    </button>
  );
}

// ---------- table ----------
export function DataTable({
  columns,
  rows,
  rowKey,
  selectedKeys = [],
  onRowClick,
  textClass = 'text-[#19334F]',
}) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="w-full min-w-0 overflow-x-auto rounded-2xl border border-slate-100">
      <table className="w-full min-w-[800px] border-collapse">
        <thead>
          <tr className="bg-[#762F35] text-white">
            {columns.map((col) => (
              <th
                key={col.key}
                className="whitespace-nowrap px-4 py-3 text-center text-sm font-semibold sm:px-6 sm:py-4 sm:text-[15px]"
              >
                {t(`labels.${col.label}`, col.label)}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className={`${textClass} text-[15px] text-left`}>
          {rows.map((row, index) => {
            const selected = selectedKeys.includes(row[rowKey]);
            return (
              <tr
                key={row[rowKey]}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={onRowClick ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onRowClick(row);
                  }
                } : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                className={`border-b border-slate-200 ${
                  onRowClick ? 'cursor-pointer hover:bg-[#E8DDD8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#762F35] active:bg-[#DDD0C8]' : ''
                } ${
                  selected
                    ? 'bg-[#E8DDD8]'
                    : index % 2 === 0
                    ? 'bg-[#F2EDEA]'
                    : 'bg-white'
                } transition-colors duration-150 ease-out`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">
                    {t(`values.${row[col.key]}`, row[col.key])}
                  </td>
                ))}
              </tr>
            );
          })}

          {rows.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="border-b border-slate-200 py-10 text-center text-slate-500"
              >
                {t('common.noRecords')}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


// ---------- modal (popup) ----------
export function Modal({ open, onClose, title, children }) {
  const text = useDashboardText();
  const [visible, setVisible] = useState(false);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) {
      setVisible(false);
      return undefined;
    }
    // ek frame baad visible = true, taake fade/scale animation chale
    const frame = requestAnimationFrame(() => setVisible(true));
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      onClick={() => closeRef.current()}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl transition-all duration-200 sm:p-7 ${
          visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-3'
        }`}
      >
        <h3 className="text-[20px] font-semibold text-[#5A4030] mb-5">{text(title)}</h3>
        {children}
      </div>
    </div>,
    document.body
  );
}

// ---------- CSV download ----------
export function downloadCSV(filename, columns, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    columns.map((c) => esc(c.label)).join(','),
    ...rows.map((r) => columns.map((c) => esc(r[c.key])).join(',')),
  ];
  // \uFEFF = Excel mein sahi khulne ke liye
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}