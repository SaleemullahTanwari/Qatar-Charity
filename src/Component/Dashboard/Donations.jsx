import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const donationsData = [
  { id: 'TXN-1001', donor: 'Qatar Airways', campaign: 'Education for All', amount: '500,000 QAR', method: 'Bank Transfer', date: '30-Aug-2025', status: 'Completed' },
  { id: 'TXN-1002', donor: 'Mohammed Abdullah', campaign: 'Orphan Support', amount: '10,000 QAR', method: 'Credit Card', date: '28-Aug-2025', status: 'Pending' },
  { id: 'TXN-1003', donor: 'Vodafone Qatar', campaign: 'Healthcare Aid', amount: '1,200,000 QAR', method: 'Mobile Wallet', date: '15-Aug-2025', status: 'Completed' },
  { id: 'TXN-1004', donor: 'Fatima Zahra', campaign: 'Food Distribution', amount: '2,000 QAR', method: 'Debit Card', date: '01-Sep-2025', status: 'Failed' },
];

const statusOptions = ['All', 'Completed', 'Pending', 'Failed'];
const methodOptions = ['All', ...new Set(donationsData.map((d) => d.method))];

const headers = ['Txn ID', 'Donor Name', 'Campaign', 'Amount', 'Payment Method', 'Date', 'Status'];

const filterButtons = [
  { key: 'completed', status: 'Completed', color: 'bg-[#1F5CFF] hover:bg-[#1749CC] ring-[#1F5CFF]' },
  { key: 'pending', status: 'Pending', color: 'bg-[#EFB300] hover:bg-[#CC9800] ring-[#EFB300]' },
  { key: 'failed', status: 'Failed', color: 'bg-[#EE1111] hover:bg-[#C70D0D] ring-[#EE1111]' },
];

function FilterSelect({ label, value, onChange, options }) {
  const { t } = useTranslation('dashboard')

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

export default function Donations() {
  const { t } = useTranslation('dashboard')
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [method, setMethod] = useState('All');

  const q = search.trim().toLowerCase();

  const filteredDonations = donationsData.filter((d) => {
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

  return (
    <div className="w-full pb-10">
      {/* PAGE HEADING */}
      <div className="mb-7">
        <h2 className="text-[26px] md:text-[28px] font-bold text-[#5A4030]">
          {t('navigation.donations')}
        </h2>
      </div>

      {/* DONATION TRANSACTIONS */}
      <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
        <h3 className="text-[18px] md:text-[20px] font-semibold text-[#5A4030] mb-5">
          {t('donations.title')}
        </h3>

        {/* SEARCH + DROPDOWNS + COUNT */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full md:w-[340px]">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 rtl:left-auto rtl:right-3.5"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('placeholders.donationSearch')}
              className="w-full bg-white border border-gray-200 h-11 rounded-lg pl-10 pr-4 text-[15px] text-[#19334F] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 rtl:pl-4 rtl:pr-10"
            />
          </div>

          <FilterSelect label="Status" value={status} onChange={setStatus} options={statusOptions} />
          <FilterSelect label="Payment Method" value={method} onChange={setMethod} options={methodOptions} />

          {/* "Showing" alag line par, right side */}
          <p className="w-full md:text-right md:pr-4 text-[15px] text-slate-500">
            {t('common.showingCount', { shown: filteredDonations.length, total: donationsData.length })}
          </p>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap items-center gap-3 mt-4 mb-5">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => toggleStatus(btn.status)}
              className={`${btn.color} inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium leading-snug text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60 sm:px-5 sm:text-[15px] ${
                status === btn.status ? 'ring-2 ring-offset-2' : ''
              }`}
            >
              {t(`donations.filterButtons.${btn.key}`)}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <div className="w-full overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="bg-[#762F35] text-white">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="whitespace-nowrap px-4 py-3 text-center text-sm font-semibold sm:px-6 sm:py-4 sm:text-[15px]"
                  >
                    {t(`labels.${h}`, h)}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="text-[#19334F] text-[15px] text-left">
              {filteredDonations.map((row, index) => (
                <tr
                  key={row.id}
                  className={`border-b border-black ${
                    index % 2 === 0 ? 'bg-[#F2EDEA]' : 'bg-white'
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.id}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.donor}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.campaign}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.amount}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{t(`values.${row.method}`, row.method)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{row.date}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[15px]">{t(`values.${row.status}`, row.status)}</td>
                </tr>
              ))}

              {filteredDonations.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-10 text-slate-500 border-b border-black"
                  >
                    {t('donations.noDonations')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}