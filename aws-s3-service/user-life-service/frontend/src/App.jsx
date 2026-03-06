import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import FinancialDetailsPage from './pages/FinancialDetailsPage.jsx';
import HealthOnboardingPage from './pages/HealthOnboardingPage.jsx';
import FinanceOnboardingPage from './pages/FinanceOnboardingPage.jsx';
import SecurityPage from './pages/SecurityPage.jsx';
import SocialPage from './pages/SocialPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />} path="/">
        <Route element={<DashboardPage />} index />
        <Route element={<FinancialDetailsPage />} path="financial" />
        <Route element={<HealthOnboardingPage />} path="health-onboarding" />
        <Route element={<FinanceOnboardingPage />} path="finance-onboarding" />
        <Route element={<SecurityPage />} path="security" />
        <Route element={<SocialPage />} path="profile" />
      </Route>
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}
