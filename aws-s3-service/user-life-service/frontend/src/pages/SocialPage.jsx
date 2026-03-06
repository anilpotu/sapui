export default function SocialPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Social Profile</h2>
      <div className="rounded-xl border border-slate-200 p-4">
        <p className="font-medium">Linked Accounts (OAuth placeholders)</p>
        <ul className="mt-2 space-y-1 text-sm text-slate-600">
          <li>GitHub: not connected</li>
          <li>LinkedIn: not connected</li>
          <li>X: not connected</li>
        </ul>
      </div>
    </div>
  );
}
