import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PageTitle, Card, CardTitle, StatCard, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
} from './DashboardUI';

const initialCampaigns = [
  { name: 'Health Aid', charity: 'Qatar Red Crescent', category: 'Medical', raised: '$25,000', status: 'Pending Approval' },
  { name: 'Education Fund', charity: 'Education Qatar', category: 'Education', raised: '$18,500', status: 'Approved' },
  { name: 'Relief Packages', charity: 'Relief Qatar', category: 'Emergency', raised: '$12,000', status: 'Rejected' },
];

const columns = [
  { key: 'name', label: 'Campaign' },
  { key: 'charity', label: 'Charity' },
  { key: 'category', label: 'Category' },
  { key: 'raised', label: 'Raised' },
  { key: 'status', label: 'Status' },
];

const alerts = [
  { type: 'danger', key: 'donationSpike' },
  { type: 'warning', key: 'failedPayments' },
  { type: 'warning', key: 'possibleDuplicate' },
];

const alertStyles = {
  danger: 'bg-[#FFE0E0] text-[#B91C1C]',
  warning: 'bg-[#FEF7C3] text-[#854D0E]',
};

export default function Authority() {
  const { t } = useTranslation('dashboard')
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');

  const rows = campaigns.filter(
    (c) =>
      matchesSearch(c, ['name', 'charity', 'category', 'status'], search) &&
      (status === 'All' || c.status === status) &&
      (category === 'All' || c.category === category)
  );

  const toggleRow = (row) =>
    setSelected((prev) =>
      prev.includes(row.name) ? prev.filter((n) => n !== row.name) : [...prev, row.name]
    );

  const updateSelected = (newStatus) => {
    if (selected.length === 0) return;
    setCampaigns((prev) =>
      prev.map((c) => (selected.includes(c.name) ? { ...c, status: newStatus } : c))
    );
    setSelected([]);
  };

  return (
    <div className="w-full pb-10">
      <PageTitle>Authority Dashboard</PageTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard label="Total Donations" value="$1.2M" />
        <StatCard label="Active Campaigns" value="45" />
        <StatCard label="Registered Charities" value="120" />
        <StatCard label="Alerts" value={alerts.length} />
      </div>

      <Card className="mb-6">
        <CardTitle className="mb-4">Campaign Approvals</CardTitle>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <ActionButton className="w-full sm:w-auto" color="green" onClick={() => updateSelected('Approved')}>
            Approve Selected
          </ActionButton>
          <ActionButton className="w-full sm:w-auto" color="red" onClick={() => updateSelected('Rejected')}>
            Reject Selected
          </ActionButton>
        </div>

        <FilterBar>
          <SearchBox value={search} onChange={setSearch} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={withAll(initialCampaigns.map((c) => c.status))} />
          <FilterSelect label="Category" value={category} onChange={setCategory} options={withAll(initialCampaigns.map((c) => c.category))} />
          <ShowingCount shown={rows.length} total={campaigns.length} />
        </FilterBar>

        <div className="mt-5">
          <DataTable
            columns={columns}
            rows={rows}
            rowKey="name"
            selectedKeys={selected}
            onRowClick={toggleRow}
            textClass="text-[#4A3A31]"
          />
        </div>
      </Card>

      <Card>
        <CardTitle className="mb-5">Suspicious Activity Alerts</CardTitle>
        <div className="flex flex-col gap-3">
          {alerts.map((alert) => (
            <div
              key={alert.key}
              className={`rounded-lg px-4 py-3 text-[15px] ${alertStyles[alert.type]}`}
            >
              {t(`authority.alerts.${alert.key}`)}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}