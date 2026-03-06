const loginRows = [
  { date: '2026-03-05 08:00', ip: '10.1.0.2', status: 'Success' },
  { date: '2026-03-04 21:14', ip: '10.1.0.2', status: 'Success' }
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Security & Privacy</h2>
      <section className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-2 text-lg font-medium">Login History</h3>
        <div className="space-y-2">
          {loginRows.map((row) => (
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2" key={`${row.date}-${row.ip}`}>
              <span>{row.date}</span>
              <span>{row.ip}</span>
              <span>{row.status}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-2 text-lg font-medium">Privacy Settings</h3>
        <div className="space-y-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked /> Notify on new login
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Enable data sharing
          </label>
        </div>
      </section>
    </div>
  );
}
