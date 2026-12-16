import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, Modal, downloadCSV,
  withAll, matchesSearch,
} from './DashboardUI';

const initialDonors = [
  { id: 'DNR-001', name: 'Qatar Airways', type: 'Corporate', total: '1,200,000 QAR', last: '15-Aug-2025', engagement: 'High' },
  { id: 'DNR-002', name: 'Mohammed Abdullah', type: 'Individual', total: '25,000 QAR', last: '28-Jul-2025', engagement: 'Medium' },
  { id: 'DNR-003', name: 'Vodafone Qatar', type: 'Corporate', total: '3,500,000 QAR', last: '10-Aug-2025', engagement: 'Very High' },
  { id: 'DNR-004', name: 'Fatima Zahra', type: 'Individual', total: '5,000 QAR', last: '01-Sep-2025', engagement: 'Low' },
];

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Donor Name' },
  { key: 'type', label: 'Type' },
  { key: 'total', label: 'Total Donations' },
  { key: 'last', label: 'Last Donation' },
  { key: 'engagement', label: 'Engagement Level' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const todayLabel = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}-${MONTHS[d.getMonth()]}-${d.getFullYear()}`;
};

// Existing data ke hisaab se: <10K Low, <100K Medium, <2M High, us se upar Very High
const engagementFor = (amount) => {
  if (amount < 10000) return 'Low';
  if (amount < 100000) return 'Medium';
  if (amount < 2000000) return 'High';
  return 'Very High';
};

const emptyForm = { name: '', type: 'Individual', total: '' };

const fieldInput =
  'w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-base text-[#19334F] placeholder:text-slate-400 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 transition sm:text-[15px]';
const fieldLabel = 'block text-[14px] font-medium text-[#5A4030] mb-1.5';

export default function Donors() {
  const { t } = useTranslation('dashboard')
  const [donors, setDonors] = useState(initialDonors);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [engagement, setEngagement] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const rows = donors.filter(
    (d) =>
      matchesSearch(d, ['id', 'name'], search) &&
      (type === 'All' || d.type === type) &&
      (engagement === 'All' || d.engagement === engagement)
  );

  const openModal = () => {
    setForm(emptyForm);
    setError('');
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  const handleAddDonor = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const amount = form.total === '' ? 0 : Number(form.total);

    if (!name) return setError('donorNameRequired');
    if (Number.isNaN(amount) || amount < 0) return setError('donorAmountInvalid');

    const nextNumber = Math.max(...donors.map((d) => parseInt(d.id.split('-')[1], 10)), 0) + 1;

    const newDonor = {
      id: `DNR-${String(nextNumber).padStart(3, '0')}`,
      name,
      type: form.type,
      total: `${amount.toLocaleString('en-US')} QAR`,
      last: amount > 0 ? todayLabel() : '-',
      engagement: engagementFor(amount),
    };

    setDonors((prev) => [...prev, newDonor]);
    // Filters reset, taake nayi row foran nazar aaye
    setSearch('');
    setType('All');
    setEngagement('All');
    closeModal();
  };

  // Jo rows abhi table mein dikh rahi hain, wohi download hoti hain
  const handleExport = () => {
    const date = new Date().toISOString().slice(0, 10);
    downloadCSV(`donor-report-${date}.csv`, columns, rows);
  };

  return (
    <div className="w-full pb-10">
      <PageTitle>Donors</PageTitle>

      <Card>
        <CardTitle>Registered Donors</CardTitle>

        <FilterBar>
          <SearchBox value={search} onChange={setSearch} placeholder="Search donor name, ID..." />
          <FilterSelect label="Type" value={type} onChange={setType} options={withAll(donors.map((d) => d.type))} />
          <FilterSelect label="Engagement" value={engagement} onChange={setEngagement} options={['All', 'Low', 'Medium', 'High', 'Very High']} />
          <ShowingCount shown={rows.length} total={donors.length} />
        </FilterBar>

        <div className="flex flex-wrap items-center gap-3 mt-4 mb-5">
          <ActionButton className="w-full sm:w-auto" color="maroon" onClick={openModal}>Add New Donor</ActionButton>
          <ActionButton className="w-full sm:w-auto" color="green" onClick={handleExport}>Export Donor Report</ActionButton>
        </div>

        <DataTable columns={columns} rows={rows} rowKey="id" />
      </Card>

      {/* ============ ADD NEW DONOR POPUP ============ */}
      <Modal open={modalOpen} onClose={closeModal} title="Add New Donor">
        <form onSubmit={handleAddDonor} noValidate>
          <div className="space-y-4">
            <div>
              <label htmlFor="donor-name" className={fieldLabel}>{t('labels.Donor Name')}</label>
              <input
                id="donor-name"
                type="text"
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t('labels.Donor Name')}
                className={fieldInput}
              />
            </div>

            <div>
              <label htmlFor="donor-type" className={fieldLabel}>{t('labels.Type')}</label>
              <div className="relative">
                <select
                  id="donor-type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className={`${fieldInput} appearance-none pr-10 cursor-pointer rtl:pl-10 rtl:pr-4`}
                >
                  <option value="Individual">{t('values.Individual')}</option>
                  <option value="Corporate">{t('values.Corporate')}</option>
                </select>
                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#19334F] rtl:right-auto rtl:left-3.5"
                />
              </div>
            </div>

            <div>
              <label htmlFor="donor-total" className={fieldLabel}>{t('labels.Total Donations (QAR)')}</label>
              <input
                id="donor-total"
                type="number"
                min="0"
                value={form.total}
                onChange={(e) => setForm({ ...form, total: e.target.value })}
                placeholder="0"
                className={fieldInput}
              />
            </div>
          </div>

          {error && <p className="mt-3 text-[14px] text-red-600">{t(`messages.${error}`)}</p>}

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={closeModal}
              className="h-11 px-5 text-[15px] font-medium text-[#762F35] bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762F35]/40"
            >
              {t('labels.Cancel')}
            </button>
            <ActionButton type="submit" color="maroon">Add Donor</ActionButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}