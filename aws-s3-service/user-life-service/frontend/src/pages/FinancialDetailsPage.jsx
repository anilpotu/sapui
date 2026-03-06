import { useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const txData = [
  { day: 'Mon', amount: 250 },
  { day: 'Tue', amount: -120 },
  { day: 'Wed', amount: 430 },
  { day: 'Thu', amount: -90 },
  { day: 'Fri', amount: 180 }
];

const recent = [
  { id: 1, description: 'Salary', amount: '+$2,500.00', date: '2026-03-01' },
  { id: 2, description: 'Groceries', amount: '-$120.00', date: '2026-03-03' },
  { id: 3, description: 'Utilities', amount: '-$90.00', date: '2026-03-04' }
];

export default function FinancialDetailsPage() {
  const [activeAccount] = useState('Primary Checking • ****1234');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Financial Details</h2>
        <p className="text-sm text-slate-500">{activeAccount}</p>
      </div>

      <section className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-3 text-lg font-medium">Cashflow (5 days)</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <AreaChart data={txData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="amount" stroke="#0369a1" fill="#bae6fd" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-3 text-lg font-medium">Recent Transactions</h3>
        <div className="space-y-2">
          {recent.map((item) => (
            <article className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2" key={item.id}>
              <div>
                <p className="font-medium">{item.description}</p>
                <p className="text-xs text-slate-500">{item.date}</p>
              </div>
              <p className="font-semibold">{item.amount}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
