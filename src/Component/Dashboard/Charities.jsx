import React, { useState } from 'react';
import {
  PageTitle, Card, CardTitle, StatCard, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
} from './DashboardUI';

const campaigns = [
  { name: 'Health Aid', category: 'Medical', raised: '$25,000', goal: '$50,000', status: 'Approved' },
  { name: 'Education Fund', category: 'Education', raised: '$18,500', goal: '$40,000', status: 'Pending' },
  { name: 'Relief Packages', category: 'Emergency', raised: '$12,000', goal: '$20,000', status: 'Rejected' },
];

const columns = [
  { key: 'name', label: 'Campaign' },
  { key: 'category', label: 'Category' },
  { key: 'raised', label: 'Raised' },
  { key: 'goal', label: 'Goal' },
  { key: 'status', label: 'Status' },
];

export default function Charities() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');

  const rows = campaigns.filter(
    (c) =>
      matchesSearch(c, ['name', 'category', 'status'], search) &&
      (status === 'All' || c.status === status) &&
      (category === 'All' || c.category === category)
  );

  return (
    <div className="w-full pb-10">
      <PageTitle>Charity Management</PageTitle>

      <div className="mb-8">
        <ActionButton className="w-full sm:w-auto" color="maroon">Upload Document</ActionButton>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <StatCard label="Total Campaigns" value="12" />
        <StatCard label="Funds Raised" value="$150,000" />
        <StatCard label="Documents Verified" value="Yes" />
      </div>

      <Card>
        <CardTitle>Registered Campaigns</CardTitle>

        <FilterBar>
          <SearchBox value={search} onChange={setSearch} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={withAll(campaigns.map((c) => c.status))} />
          <FilterSelect label="Category" value={category} onChange={setCategory} options={withAll(campaigns.map((c) => c.category))} />
          <ShowingCount shown={rows.length} total={campaigns.length} />
        </FilterBar>

        <div className="mt-5">
          <DataTable columns={columns} rows={rows} rowKey="name" textClass="text-[#4A3A31]" />
        </div>
      </Card>
    </div>
  );
}