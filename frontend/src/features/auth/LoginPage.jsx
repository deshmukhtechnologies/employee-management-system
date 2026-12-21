import { Link } from 'react-router-dom';

export function LoginPage() {
  return (
    <main className="page-shell">
      <p className="eyebrow">DT-P001 · Employee Management System</p>
      <h1>Authentication is planned</h1>
      <p>
        Sign-in and account provisioning are not part of this foundation release.
        Protected application routes remain unavailable until authentication is implemented.
      </p>
      <Link to="/">Return to service status</Link>
    </main>
  );
}
