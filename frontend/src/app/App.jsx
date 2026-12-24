import { Link, Route, Routes } from 'react-router-dom';
import { HealthPage } from '../features/health/HealthPage.jsx';
import { LoginPage } from '../features/auth/LoginPage.jsx';
import { ProtectedRoute } from '../features/auth/ProtectedRoute.jsx';
import { DashboardPage } from '../features/dashboard/DashboardPage.jsx';
import { ModulePlaceholder, RoleLayout } from '../shared/layout/RoleLayout.jsx';

function ForbiddenPage() {
  return (
    <main className="page-shell">
      <h1>Access not permitted</h1>
      <p>Your account does not have access to this area.</p>
      <Link to="/">Return to service status</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage preview />} />
      <Route path="/dashboard" element={<DashboardPage preview />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forbidden" element={<ForbiddenPage />} />
      <Route path="/app" element={<ProtectedRoute><RoleLayout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route
          path="people"
          element={
            <ProtectedRoute roles={['SUPER_ADMIN', 'MANAGEMENT', 'HR', 'MANAGER']}>
              <ModulePlaceholder />
            </ProtectedRoute>
          }
        />
        <Route
          path="workspace"
          element={
            <ProtectedRoute roles={['EMPLOYEE', 'MANAGER']}>
              <ModulePlaceholder />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<HealthPage />} />
    </Routes>
  );
}
