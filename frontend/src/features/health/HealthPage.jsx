import { useEffect, useState } from 'react';
import { getHealth } from './healthApi.js';
import { StatusCard } from '../../shared/components/StatusCard.jsx';

export function HealthPage() {
  const [health, setHealth] = useState({ state: 'checking' });

  useEffect(() => {
    let active = true;

    getHealth()
      .then((response) => {
        if (active) {
          setHealth({ state: 'up', response });
        }
      })
      .catch((error) => {
        if (active) {
          setHealth({
            state: 'down',
            message: error instanceof Error ? error.message : 'The API could not be reached.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page-shell">
      <header className="brand">
        <div className="brand-mark" aria-hidden="true">DT</div>
        <div>
          <p className="eyebrow">DESHMUKH TECHNOLOGIES LLP</p>
          <p className="project-code">PROJECT DT-P001</p>
        </div>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">EMPLOYEE MANAGEMENT SYSTEM</p>
        <h1 id="page-title">A strong foundation for better work.</h1>
        <p className="intro">
          The application foundation is ready. This starter release verifies the
          connection between the web client and versioned API.
        </p>
      </section>

      <StatusCard
        title="API connection"
        className={`status-${health.state}`}
        ariaLive="polite"
        badge={health.state === 'up' ? 'CONNECTED' : undefined}
      >
        {health.state === 'checking' && <p>Checking service availability…</p>}
        {health.state === 'up' && (
          <p>
            Service is {health.response.status.toLowerCase()} · {health.response.version}
          </p>
        )}
        {health.state === 'down' && (
          <p>Unable to reach the API: {health.message}</p>
        )}
      </StatusCard>

      <footer className="page-footer">
        <span>Modular monolith foundation</span>
        <span>React · Spring Boot · MySQL</span>
      </footer>
    </main>
  );
}
