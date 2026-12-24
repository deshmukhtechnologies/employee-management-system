import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/useAuth.js';
import { StatusCard } from '../components/StatusCard.jsx';

const navigation = [
  { label: 'Overview', path: '/app', roles: ['SUPER_ADMIN', 'MANAGEMENT', 'HR', 'MANAGER', 'EMPLOYEE'] },
  { label: 'People', path: '/app/people', roles: ['SUPER_ADMIN', 'MANAGEMENT', 'HR', 'MANAGER'] },
  { label: 'My workspace', path: '/app/workspace', roles: ['EMPLOYEE', 'MANAGER'] },
];

export function ModulePlaceholder() {
  return (
    <StatusCard title="Workspace foundation">
      <p>Business modules will be introduced in later project phases.</p>
    </StatusCard>
  );
}

export function RoleLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const items = navigation.filter((item) => item.roles.includes(user.role));

  if (pathname === '/app') {
    return <Outlet />;
  }

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <p className="eyebrow">DT-P001</p>
        <nav aria-label="Main navigation">
          {items.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/app'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}
