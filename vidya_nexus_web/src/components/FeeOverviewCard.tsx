import { useMemo, useState } from 'react';
import Card from './Card';
import MaterialChart from './charts/MaterialChart';

interface FeeOverviewCardProps {
  totalCollected: number;
  totalPending: number;
}

const PERIOD_OPTIONS = [
  { label: 'Quarterly', value: 'quarterly' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'By Class', value: 'class' },
];

const ACADEMIC_YEARS = ['2023-2024', '2024-2025'];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export default function FeeOverviewCard({ totalCollected, totalPending }: FeeOverviewCardProps) {
  const [period, setPeriod] = useState<(typeof PERIOD_OPTIONS)[number]['value']>('quarterly');
  const [year, setYear] = useState<string>('2024-2025');

  const chartConfig = useMemo(() => {
    switch (period) {
      case 'monthly':
        return {
          labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
          datasets: [
            {
              label: 'Collected',
              data: [18, 22, 25, 28, 24, 30].map((value) => value * 10_000),
              backgroundColor: 'rgba(0, 123, 255, 0.75)',
            },
            {
              label: 'Pending',
              data: [6, 5, 4, 3, 5, 2].map((value) => value * 10_000),
              backgroundColor: 'rgba(220, 53, 69, 0.75)',
            },
          ],
        };
      case 'class':
        return {
          labels: ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
          datasets: [
            {
              label: 'Collected',
              data: [45, 48, 52, 50].map((value) => value * 10_000),
              backgroundColor: 'rgba(0, 123, 255, 0.75)',
            },
            {
              label: 'Pending',
              data: [8, 10, 6, 9].map((value) => value * 10_000),
              backgroundColor: 'rgba(220, 53, 69, 0.75)',
            },
          ],
        };
      default:
        return {
          labels: ['Q1', 'Q2', 'Q3', 'Q4'],
          datasets: [
            {
              label: 'Collected',
              data: [38, 42, 46, 50].map((value) => value * 10_000),
              backgroundColor: 'rgba(0, 123, 255, 0.75)',
            },
            {
              label: 'Pending',
              data: [12, 9, 7, 5].map((value) => value * 10_000),
              backgroundColor: 'rgba(220, 53, 69, 0.75)',
            },
          ],
        };
    }
  }, [period]);

  const total = totalCollected + totalPending;
  const collectedShare = Math.round((totalCollected / total) * 100);
  const pendingShare = 100 - collectedShare;

  return (
    <Card hoverable className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Fee Overview</h3>
          <p className="text-sm text-gray-500">Collected vs Pending fees for the selected academic year.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
          >
            {ACADEMIC_YEARS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <div className="flex overflow-hidden rounded-full border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600">
            {PERIOD_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => setPeriod(option.value)}
                className={`px-3 py-1.5 transition-all ${
                  period === option.value
                    ? 'bg-[#007BFF] text-white shadow-sm'
                    : 'hover:bg-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Collected</p>
          <p className="mt-2 text-2xl font-bold text-blue-700">{formatCurrency(totalCollected)}</p>
          <p className="text-xs text-blue-500">{collectedShare}% of total fees</p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-600">Pending</p>
          <p className="mt-2 text-2xl font-bold text-red-600">{formatCurrency(totalPending)}</p>
          <p className="text-xs text-red-500">{pendingShare}% awaiting payment</p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Total Fees</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700">{formatCurrency(total)}</p>
          <p className="text-xs text-emerald-500">Across {year}</p>
        </div>
      </div>

      <div className="h-72 rounded-2xl border border-gray-100 bg-white/60 p-4">
        <MaterialChart
          type="bar"
          labels={chartConfig.labels}
          datasets={chartConfig.datasets}
          options={{
            maxValue: Math.max(...chartConfig.datasets.flatMap((dataset) => dataset.data)) * 1.2,
            formatValue: (value) => `₹${Math.round(value / 1000)}K`,
          }}
        />
      </div>

      <div className="grid gap-4 text-xs text-gray-500 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3">
          <p className="font-semibold text-gray-700">Automation Insight</p>
          <p className="mt-1">Auto-reminders have reduced overdue invoices by 12% compared to last term.</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3">
          <p className="font-semibold text-gray-700">Filters</p>
          <p className="mt-1">Switch between period views to analyze class-wise or quarterly performance.</p>
        </div>
      </div>
    </Card>
  );
}
