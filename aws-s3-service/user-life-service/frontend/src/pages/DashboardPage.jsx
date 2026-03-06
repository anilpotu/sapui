import { useMemo } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const trend = [
  { month: 'Jan', balance: 12000 },
  { month: 'Feb', balance: 13100 },
  { month: 'Mar', balance: 12550 },
  { month: 'Apr', balance: 14200 }
];

export default function DashboardPage() {
  const cards = useMemo(
    () => [
      { label: 'Financial Health', value: '$14,200' },
      { label: 'Physical Health', value: '72kg | 176cm' },
      { label: 'Social Reach', value: '2,130 followers' }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Unified Dashboard</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <article className="rounded-xl border border-slate-200 p-4" key={card.label}>
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-1 text-xl font-semibold">{card.value}</p>
          </article>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-3 text-lg font-medium">Financial Trend</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={trend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="balance" stroke="#0ea5e9" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
