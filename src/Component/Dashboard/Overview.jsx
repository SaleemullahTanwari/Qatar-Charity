import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ChevronDown } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// ---------- DATA ----------
const trendData = [
  { name: 'Jan', donations: 20000 },
  { name: 'Feb', donations: 35000 },
  { name: 'Mar', donations: 28000 },
  { name: 'Apr', donations: 42000 },
  { name: 'May', donations: 52000 },
];

const statCards = [
  { title: 'Total Donations', value: '$1.2M' },
  { title: 'Active Campaigns', value: '45' },
  { title: 'Registered Charities', value: '120' },
  { title: 'Beneficiaries', value: '8,540' },
];

const topCampaigns = [
  { name: 'Health Aid', amount: '$250K', category: 'Health' },
  { name: 'Education Fund', amount: '$180K', category: 'Education' },
  { name: 'Relief Packages', amount: '$120K', category: 'Relief' },
];

const periods = {
  All: trendData.length,
  'Last 3 Months': 3,
  'Last 2 Months': 2,
};
const categories = ['All', 'Health', 'Education', 'Relief'];

// 4 stat cards + 1 chart + 3 campaigns = 8
const TOTAL_ITEMS = statCards.length + 1 + topCampaigns.length;

// ---------- SELECT ----------
function FilterSelect({ label, value, onChange, options }) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="relative w-full sm:w-[184px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-3 pr-9 py-1.5 text-base text-[#1E293B] focus:outline-none focus:border-[#762F35] cursor-pointer sm:text-sm rtl:pl-9 rtl:pr-3"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {t(`filters.${label}`, label)}: {t(`values.${opt}`, t(`labels.${opt}`, opt))}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#1E293B] rtl:right-auto rtl:left-3"
      />
    </div>
  );
}

// ---------- PAGE ----------
export default function Overview() {
  const { t } = useTranslation('dashboard')
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('All');
  const [category, setCategory] = useState('All');

  const q = search.trim().toLowerCase();
  const matches = (text) => !q || text.toLowerCase().includes(q);

  const visibleStats = statCards.filter((s) => matches(s.title));
  const showChart = matches(t('overview.donationTrends'));
  const visibleCampaigns = topCampaigns.filter(
    (c) => (category === 'All' || c.category === category) && matches(c.name)
  );
  const chartData = trendData.slice(-periods[period]);

  const visibleCount =
    visibleStats.length + (showChart ? 1 : 0) + visibleCampaigns.length;

  const resetFilters = () => {
    setSearch('');
    setPeriod('All');
    setCategory('All');
  };

  return (
    <div className="w-full">
      {/* ============ FILTER BAR ============ */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 rtl:left-auto rtl:right-3"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('placeholders.overviewSearch')}
            className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-3 py-1.5 text-base text-[#1E293B] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] sm:text-sm rtl:pl-3 rtl:pr-9"
          />
        </div>

        <FilterSelect
          label="Period"
          value={period}
          onChange={setPeriod}
          options={Object.keys(periods)}
        />
        <FilterSelect
          label="Category"
          value={category}
          onChange={setCategory}
          options={categories}
        />

        <p className="sm:ml-7 rtl:sm:ml-0 rtl:sm:mr-7 text-sm text-slate-500">{t('common.showingCount', { shown: visibleCount, total: TOTAL_ITEMS })}</p>
      </div>

      {/* ============ EMPTY STATE ============ */}
      {visibleCount === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center shadow-md">
          <p className="text-base font-medium text-[#4A3A31] mb-1">
            {t('common.noResults')}
          </p>
          <p className="text-sm text-slate-500 mb-4">
            {t('common.tryDifferentSearch')}
          </p>
          <button
            onClick={resetFilters}
            className="bg-[#762F35] hover:bg-[#5f252a] text-white text-sm font-medium py-2 px-5 rounded-lg transition-colors"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      )}

      {/* ============ STAT CARDS ============ */}
      {visibleStats.length > 0 && (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {visibleStats.map((stat) => (
            <div
              key={stat.title}
              className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"
            >
              <p className="text-[13px] text-slate-500">{t(`labels.${stat.title}`, stat.title)}</p>
              <p className="text-[26px] leading-tight font-bold text-[#762F35]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ============ CHART + CAMPAIGNS ============ */}
      {(showChart || visibleCampaigns.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {showChart && (
            <div
              className={`flex h-[280px] min-w-0 flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:h-[300px] sm:p-5 ${
                visibleCampaigns.length === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-lg font-semibold text-[#4A3A31] mb-1">
                {t('overview.donationTrends')}
              </h3>

              <div className="w-full flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 4, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ECEEF1" />
                    <XAxis
                      dataKey="name"
                      tickFormatter={(month) => t(`months.${month}`, month)}
                      axisLine={{ stroke: '#6B4A4A' }}
                      tickLine={{ stroke: '#6B4A4A' }}
                      tick={{ fill: '#4A3A31', fontSize: 11 }}
                    />
                    <YAxis
                      domain={[0, 60000]}
                      ticks={[0, 15000, 30000, 45000, 60000]}
                      axisLine={{ stroke: '#6B4A4A' }}
                      tickLine={{ stroke: '#6B4A4A' }}
                      tick={{ fill: '#4A3A31', fontSize: 11 }}
                      width={44}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0',
                        fontSize: 12,
                      }}
                      labelStyle={{ fontWeight: 'bold', color: '#4A3A31' }}
                      itemStyle={{ color: '#762F35', fontWeight: '600' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="donations"
                      stroke="#762F35"
                      strokeWidth={1.8}
                      dot={{ r: 3, fill: '#fff', stroke: '#762F35', strokeWidth: 1.5 }}
                      activeDot={{ r: 5, fill: '#762F35', stroke: '#fff', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {visibleCampaigns.length > 0 && (
            <div
              className={`h-[280px] min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:h-[300px] sm:p-5 ${
                !showChart ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-lg font-semibold text-[#4A3A31] mb-3">
                {t('overview.topCampaigns')}
              </h3>

              <div className="flex flex-col gap-2">
                {visibleCampaigns.map((campaign) => (
                  <div
                    key={campaign.name}
                    className="flex items-center justify-between gap-4 text-base text-[#1E293B]"
                  >
                    <span>{t(`values.${campaign.name}`, campaign.name)}</span>
                    <span>{campaign.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}