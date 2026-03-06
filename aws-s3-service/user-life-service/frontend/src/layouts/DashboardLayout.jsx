import { LayoutDashboard, Shield, Wallet, HeartPulse, UserCircle2 } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const items = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/financial', label: 'Financial', icon: Wallet },
  { to: '/health-onboarding', label: 'Health Onboarding', icon: HeartPulse },
  { to: '/finance-onboarding', label: 'Finance Onboarding', icon: Wallet },
  { to: '/security', label: 'Security', icon: Shield },
  { to: '/profile', label: 'Social', icon: UserCircle2 }
];

export default function DashboardLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-sky-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 p-4 md:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h1 className="mb-6 text-xl font-semibold">User Life-Service</h1>
          <nav className="space-y-2">
            {items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to;
              return (
                <Link
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                    active ? 'bg-brand-500 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  key={item.to}
                  to={item.to}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
