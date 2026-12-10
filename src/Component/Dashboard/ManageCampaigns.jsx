import React, { useState } from 'react';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
} from './DashboardUI';

const campaigns = [
  { name: 'Health Aid', category: 'Medical', goal: '$50,000', raised: '$25,000', status: 'Approved' },
  { name: 'Education Fund', category: 'Education', goal: '$40,000', raised: '$18,500', status: 'Pending' },
];

const columns = [
  { key: 'name', label: 'Campaign' },
  { key: 'category', label: 'Category' },
  { key: 'goal', label: 'Goal' },
  { key: 'raised', label: 'Raised' },
  { key: 'status', label: 'Status' },
];

export default function ManageCampaigns() {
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
      <PageTitle>Manage Campaigns</PageTitle>

      <div className="mb-8">
        <ActionButton color="maroon">Create Campaign</ActionButton>
      </div>

      <Card>
        <CardTitle>Existing Campaigns</CardTitle>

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