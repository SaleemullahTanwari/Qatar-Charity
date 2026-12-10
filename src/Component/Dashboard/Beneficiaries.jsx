import React, { useState } from 'react';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
} from './DashboardUI';

const beneficiaries = [
  { id: 'BNF-001', name: 'Ahmed Khan', nationalId: 'QA123456789', campaign: 'Health Aid', aid: 'Yes', status: 'Approved' },
  { id: 'BNF-002', name: 'Fatima Ali', nationalId: 'QA987654321', campaign: 'Education Fund', aid: 'No', status: 'Pending' },
  { id: 'BNF-003', name: 'Mohammed Saad', nationalId: 'QA555666777', campaign: 'Relief Packages', aid: 'Yes', status: 'Duplicate Flagged' },
];

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'nationalId', label: 'National ID' },
  { key: 'campaign', label: 'Campaign' },
  { key: 'aid', label: 'Aid Received' },
  { key: 'status', label: 'Status' },
];

export default function Beneficiaries() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [campaign, setCampaign] = useState('All');

  const rows = beneficiaries.filter(
    (b) =>
      matchesSearch(b, ['id', 'name', 'nationalId', 'campaign'], search) &&
      (status === 'All' || b.status === status) &&
      (campaign === 'All' || b.campaign === campaign)
  );

  return (
    <div className="w-full pb-10">
      <PageTitle>Beneficiaries</PageTitle>

      <Card className="mb-8">
        <CardTitle>Manage Beneficiaries</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ActionButton color="maroon" className="w-full">Add New Beneficiary</ActionButton>
          <ActionButton color="green" className="w-full">Sync with Sandi</ActionButton>
        </div>
      </Card>

      <Card>
        <CardTitle>Sandi Synced Beneficiaries</CardTitle>

        <FilterBar>
          <SearchBox value={search} onChange={setSearch} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={withAll(beneficiaries.map((b) => b.status))} />
          <FilterSelect label="Campaign" value={campaign} onChange={setCampaign} options={withAll(beneficiaries.map((b) => b.campaign))} />
          <ShowingCount shown={rows.length} total={beneficiaries.length} />
        </FilterBar>

        <div className="mt-5">
          <DataTable columns={columns} rows={rows} rowKey="id" textClass="text-[#4A3A31]" />
        </div>
      </Card>
    </div>
  );
}