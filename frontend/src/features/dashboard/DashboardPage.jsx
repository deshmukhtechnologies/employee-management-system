import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './dashboard.css';

const employees = [
  { name: 'Sofia Chen', role: 'Product Designer', department: 'Product', initials: 'SC', color: 'lilac', status: 'Active' },
  { name: 'Marcus Johnson', role: 'Engineering Lead', department: 'Engineering', initials: 'MJ', color: 'blue', status: 'Active' },
  { name: 'Priya Kapoor', role: 'People Partner', department: 'People', initials: 'PK', color: 'peach', status: 'On leave' },
  { name: 'Daniel Kim', role: 'Account Executive', department: 'Sales', initials: 'DK', color: 'mint', status: 'Active' },
];

const headcount = [
  { month: 'Jan', value: 116 },
  { month: 'Feb', value: 117 },
  { month: 'Mar', value: 119 },
  { month: 'Apr', value: 120 },
  { month: 'May', value: 121 },
  { month: 'Jun', value: 122 },
  { month: 'Jul', value: 121 },
  { month: 'Aug', value: 123 },
  { month: 'Sep', value: 124 },
  { month: 'Oct', value: 125 },
  { month: 'Nov', value: 126 },
  { month: 'Dec', value: 128 },
];

const recentHeadcount = [
  { month: 'W1', value: 124 },
  { month: 'W2', value: 125 },
  { month: 'W3', value: 126 },
  { month: 'W4', value: 128 },
];

const departments = [
  { name: 'Engineering', count: 42, share: 78, color: 'indigo' },
  { name: 'Product & Design', count: 24, share: 55, color: 'violet' },
  { name: 'Sales', count: 19, share: 44, color: 'teal' },
  { name: 'People & Ops', count: 15, share: 35, color: 'amber' },
];

const activities = [
  { initials: 'JL', color: 'peach', text: <><strong>Jamie Lee</strong> joined the Product team</>, time: '10:42 AM' },
  { initials: 'AP', color: 'mint', text: <><strong>Alex Park</strong> completed onboarding</>, time: '9:18 AM' },
  { initials: 'SR', color: 'lilac', text: <><strong>Sam Rivera</strong> requested time off</>, time: 'Yesterday' },
];

function Icon({ name, size = 18 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    chart: <><path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></>,
  };

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatToday() {
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());
}

export function DashboardPage() {
  const [period, setPeriod] = useState('This year');
  const [search, setSearch] = useState('');
  const visibleEmployees = useMemo(
    () => employees.filter((employee) => employee.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );
  const chartData = period === 'This year'
    ? headcount
    : period === '6 months'
      ? headcount.slice(-6)
      : recentHeadcount;
  const chartRange = `${chartData[0].value} to ${chartData[chartData.length - 1].value}`;

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" to="/" aria-label="EMS home">
          <span className="dashboard-brand-mark">E</span>
          <span>EMS</span>
        </Link>

        <p className="sidebar-label">WORKSPACE</p>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <a className="dashboard-nav-link active" href="#overview" aria-current="page"><Icon name="grid" /> Overview</a>
          <a className="dashboard-nav-link" href="#team"><Icon name="people" /> People <span className="nav-count">128</span></a>
          <a className="dashboard-nav-link" href="#attendance"><Icon name="clock" /> Attendance</a>
          <a className="dashboard-nav-link" href="#time-off"><Icon name="calendar" /> Time off <span className="nav-dot" /></a>
          <a className="dashboard-nav-link" href="#insights"><Icon name="chart" /> Insights</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-spark">✳</div>
            <strong>Need a hand?</strong>
            <p>Visit the help center for tips and answers.</p>
            <a href="#help">Get help <Icon name="arrow" size={14} /></a>
          </div>
          <a className="dashboard-nav-link settings-link" href="#settings"><Icon name="settings" /> Settings</a>
          <div className="sidebar-workspace">
            <span className="workspace-avatar">A</span>
            <span><strong>Acme Studio</strong><small>Free plan</small></span>
            <span className="workspace-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="dashboard-topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>Overview</strong></div>
          <div className="topbar-actions">
            <label className="dashboard-search">
              <Icon name="search" size={17} />
              <input aria-label="Search people" placeholder="Search people..." value={search} onChange={(event) => setSearch(event.target.value)} />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <Icon name="bell" />
              <span />
            </button>
            <button className="profile-button" type="button" aria-label="Signed in as Suraj, HR Manager">
              <span className="profile-avatar">SU</span>
              <span className="profile-copy"><strong>Suraj</strong><small>HR Manager</small></span>
              <span className="profile-caret">⌄</span>
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <p className="dashboard-date">{formatToday()} <span>·</span> Your company at a glance</p>
              <h1>{getGreeting()}, Suraj <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">Here’s what’s happening with your people today.</p>
            </div>
            <button className="outline-button" type="button" onClick={() => window.print()}><Icon name="download" size={16} /> Export report</button>
          </section>

          <section className="metric-grid" aria-label="People metrics">
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Total employees</span><span className="metric-icon metric-icon-blue"><Icon name="people" /></span></div>
              <div className="metric-value">128 <span className="metric-trend positive"><Icon name="arrow" size={13} /> 8.2%</span></div>
              <p className="metric-footnote">vs. last month</p>
              <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="metric-card" id="attendance">
              <div className="metric-top"><span className="metric-label">Present today</span><span className="metric-icon metric-icon-green"><Icon name="clock" /></span></div>
              <div className="metric-value">112 <span className="metric-trend positive"><Icon name="arrow" size={13} /> 4.6%</span></div>
              <p className="metric-footnote">87.5% of your team</p>
              <div className="metric-progress"><span style={{ width: '87.5%' }} /></div>
            </article>
            <article className="metric-card" id="time-off">
              <div className="metric-top"><span className="metric-label">On leave</span><span className="metric-icon metric-icon-orange"><Icon name="calendar" /></span></div>
              <div className="metric-value">08 <span className="metric-neutral">today</span></div>
              <p className="metric-footnote">3 returning tomorrow</p>
              <div className="leave-avatars" aria-label="Three employees returning tomorrow"><span>JL</span><span>MK</span><span>+5</span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Open positions</span><span className="metric-icon metric-icon-purple"><Icon name="chart" /></span></div>
              <div className="metric-value">06 <span className="metric-trend neutral-trend">2 new</span></div>
              <p className="metric-footnote">Across 4 departments</p>
              <div className="opening-tags"><span>Engineering</span><span>Design</span></div>
            </article>
          </section>

          <section className="analytics-grid" id="insights">
            <article className="panel headcount-panel">
              <div className="panel-heading">
                <div><h2>Team growth</h2><p>Employee headcount over time</p></div>
                <div className="period-switch" role="group" aria-label="Chart time period">
                  {['This year', '6 months', '30 days'].map((option) => (
                    <button className={period === option ? 'selected' : ''} key={option} onClick={() => setPeriod(option)} type="button" aria-pressed={period === option}>{option}</button>
                  ))}
                </div>
              </div>
              <div className="chart-legend"><span /><strong>Headcount</strong><small>+12 this year</small></div>
              <div className="growth-chart" role="img" aria-label={`Team headcount grew from ${chartRange} employees during ${period.toLowerCase()}`}>
                <div className="chart-y-labels"><span>140</span><span>105</span><span>70</span><span>35</span><span>0</span></div>
                <div className="chart-plot">
                  <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
                  <div className="chart-bars">
                    {chartData.map((item) => <div className="chart-bar-wrap" key={item.month}><div className="chart-bar" style={{ height: `${(item.value / 140) * 100}%` }} title={`${item.month}: ${item.value} employees`} /><span>{item.month}</span></div>)}
                  </div>
                </div>
              </div>
            </article>

            <article className="panel department-panel">
              <div className="panel-heading">
                <div><h2>By department</h2><p>Team distribution</p></div>
                <button className="more-button" type="button" aria-label="Department chart options">···</button>
              </div>
              <div className="department-total"><strong>128</strong><span>people across 8 teams</span></div>
              <div className="department-list">
                {departments.map((department) => (
                  <div className="department-row" key={department.name}>
                    <div className="department-label"><span className={`department-dot ${department.color}`} /><span>{department.name}</span><strong>{department.count}</strong></div>
                    <div className="department-track"><span className={department.color} style={{ width: `${department.share}%` }} /></div>
                  </div>
                ))}
              </div>
              <a className="panel-link" href="#team">View all departments <Icon name="chevron" size={15} /></a>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel team-panel" id="team">
              <div className="panel-heading">
                <div><h2>People</h2><p>Your team, all in one place</p></div>
                <a className="panel-link" href="#team">View directory <Icon name="chevron" size={15} /></a>
              </div>
              <div className="table-wrap">
                <table className="people-table">
                  <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>STATUS</th><th /></tr></thead>
                  <tbody>
                    {visibleEmployees.map((employee) => (
                      <tr key={employee.name}>
                        <td><div className="employee-cell"><span className={`person-avatar ${employee.color}`}>{employee.initials}</span><span><strong>{employee.name}</strong><small>{employee.role}</small></span></div></td>
                        <td className="department-cell">{employee.department}</td>
                        <td><span className={`status-pill ${employee.status === 'Active' ? 'status-active' : 'status-leave'}`}><i />{employee.status}</span></td>
                        <td><button className="row-more" type="button" aria-label={`More options for ${employee.name}`}>···</button></td>
                      </tr>
                    ))}
                    {visibleEmployees.length === 0 && <tr><td className="empty-search" colSpan="4">No people match “{search}”.</td></tr>}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel activity-panel" id="activity">
              <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest team updates</p></div><button className="more-button" type="button" aria-label="Activity options">···</button></div>
              <div className="activity-list">
                {activities.map((activity) => (
                  <div className="activity-item" key={activity.initials}>
                    <span className={`person-avatar ${activity.color}`}>{activity.initials}</span>
                    <div className="activity-copy"><p>{activity.text}</p><small>{activity.time}</small></div>
                  </div>
                ))}
              </div>
              <a className="panel-link activity-link" href="#activity">See all activity <Icon name="chevron" size={15} /></a>
            </article>
          </section>
          <footer className="dashboard-footer"><span>EMS <i /> Employee experience, made simpler.</span><span>Data shown is sample workspace data</span></footer>
        </div>
      </main>
    </div>
  );
}
