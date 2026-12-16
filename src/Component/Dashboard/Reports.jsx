import React, { useState } from 'react';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar,
  ShowingCount, ActionButton, DataTable, withAll, matchesSearch,
} from './DashboardUI';

const reports = [
  { id: '#RPT-001', campaign: 'Health Aid', date: '2025-08-01', type: 'Financial', status: 'Completed' },
  { id: '#RPT-002', campaign: 'Education Fund', date: '2025-08-05', type: 'Compliance', status: 'Completed' },
  { id: '#RPT-003', campaign: 'Relief Packages', date: '2025-08-10', type: 'Financial', status: 'In Progress' },
];

const columns = [
  { key: 'id', label: 'Report ID' },
  { key: 'campaign', label: 'Campaign' },
  { key: 'date', label: 'Generated On' },
  { key: 'type', label: 'Type' },
  { key: 'status', label: 'Status' },
];

export default function Reports() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  const [campaign, setCampaign] = useState('All');

  const rows = reports.filter(
    (r) =>
      matchesSearch(r, ['id', 'campaign', 'type', 'status'], search) &&
      (status === 'All' || r.status === status) &&
      (type === 'All' || r.type === type) &&
      (campaign === 'All' || r.campaign === campaign)
  );

  return (
    <div className="w-full pb-10">
      <PageTitle>Reports &amp; Compliance</PageTitle>

      <div className="mb-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <ActionButton className="w-full sm:w-auto" color="maroon">Generate Report</ActionButton>
        <ActionButton className="w-full sm:w-auto" color="blue">Download PDF</ActionButton>
        <ActionButton className="w-full sm:w-auto" color="green">Export Excel</ActionButton>
      </div>

      <Card>
        <CardTitle>Generated Reports</CardTitle>

        <FilterBar>
          <SearchBox value={search} onChange={setSearch} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={withAll(reports.map((r) => r.status))} />
          <FilterSelect label="Type" value={type} onChange={setType} options={withAll(reports.map((r) => r.type))} />
          <FilterSelect label="Campaign" value={campaign} onChange={setCampaign} options={withAll(reports.map((r) => r.campaign))} />
          <ShowingCount
            shown={rows.length}
            total={reports.length}
            className="w-full md:text-right md:pr-4"
          />
        </FilterBar>

        <div className="mt-3">
          <DataTable columns={columns} rows={rows} rowKey="id" textClass="text-[#4A3A31]" />
        </div>
      </Card>
    </div>
  );
}