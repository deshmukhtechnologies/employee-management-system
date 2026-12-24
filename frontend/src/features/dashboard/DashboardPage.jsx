import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.js';
import './dashboard.css';

const peopleRoles = ['SUPER_ADMIN', 'MANAGEMENT', 'HR', 'MANAGER'];

const previewUser = {
  displayName: 'Demo User',
  role: 'MANAGEMENT',
  organizationName: 'Sample Workspace',
};

const roleLabels = {
  SUPER_ADMIN: 'Super Admin',
  MANAGEMENT: 'Management',
  HR: 'HR Manager',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee',
};

const employees = [
  { name: 'Sofia Chen', role: 'Product Designer', department: 'Product', initials: 'SC', color: 'lilac', status: 'Active' },
  { name: 'Marcus Johnson', role: 'Engineering Lead', department: 'Engineering', initials: 'MJ', color: 'blue', status: 'Active' },
  { name: 'Priya Kapoor', role: 'People Partner', department: 'People', initials: 'PK', color: 'peach', status: 'On leave' },
  { name: 'Daniel Kim', role: 'Account Executive', department: 'Sales', initials: 'DK', color: 'mint', status: 'Active' },
];

const attendanceByPeriod = {
  'This week': [
    { day: 'Mon', value: 88 },
    { day: 'Tue', value: 91 },
    { day: 'Wed', value: 86 },
    { day: 'Thu', value: 94 },
    { day: 'Fri', value: 90 },
    { day: 'Sat', value: 64 },
    { day: 'Sun', value: 52 },
  ],
  'Last week': [
    { day: 'Mon', value: 85 },
    { day: 'Tue', value: 89 },
    { day: 'Wed', value: 92 },
    { day: 'Thu', value: 87 },
    { day: 'Fri', value: 91 },
    { day: 'Sat', value: 61 },
    { day: 'Sun', value: 48 },
  ],
  'This month': [
    { day: 'W1', value: 88 },
    { day: 'W2', value: 90 },
    { day: 'W3', value: 87 },
    { day: 'W4', value: 92 },
  ],
};

const departments = [
  { name: 'Engineering', count: 42, share: 33, color: 'indigo' },
  { name: 'Product & Design', count: 28, share: 22, color: 'violet' },
  { name: 'Sales', count: 24, share: 19, color: 'teal' },
  { name: 'People & Ops', count: 18, share: 14, color: 'amber' },
  { name: 'Finance', count: 16, share: 12, color: 'orange' },
];

const approvals = [
  { initials: 'AR', name: 'Aarav Rao', request: 'Annual leave', detail: '3 days · Dec 26–28', submitted: '2 hours ago', color: 'peach' },
  { initials: 'PS', name: 'Priya Shah', request: 'Expense reimbursement', detail: '₹8,400 · submitted 11:20 AM', submitted: 'Today', color: 'mint' },
  { initials: 'VK', name: 'Vikram Kumar', request: 'Personal leave', detail: '1 day · Dec 29', submitted: 'Yesterday', color: 'blue' },
];

function Icon({ name, size = 18 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    chart: <><path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />,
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

export function DashboardPage({ preview = false }) {
  const { user: authenticatedUser } = useAuth();
  const user = authenticatedUser || (preview ? previewUser : null);
  const [period, setPeriod] = useState('This week');
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('ems-dashboard-theme') === 'light' ? 'light' : 'dark'
  ));
  const visibleEmployees = useMemo(
    () => employees.filter((employee) => employee.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );
  if (!user) {
    throw new Error('DashboardPage requires an authenticated user outside preview mode');
  }

  const displayName = user.displayName || user.name || 'there';
  const firstName = String(displayName).trim().split(/\s+/)[0] || 'there';
  const initials = String(displayName)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'U';
  const roleLabel = roleLabels[user.role] || 'Team member';
  const workspaceName = user.organizationName || 'Your workspace';
  const chartData = attendanceByPeriod[period];
  const chartValues = chartData.map((item) => item.value);
  const chartRange = `${Math.min(...chartValues)}% to ${Math.max(...chartValues)}%`;
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('ems-dashboard-theme', nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="dashboard-shell" data-theme={theme}>
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" to="/" aria-label="Deshmukh Technologies EMS home">
          <span className="dashboard-brand-mark">DT</span>
          <span>Deshmukh <span className="brand-light">EMS</span></span>
        </Link>

        <p className="sidebar-label">ADMIN MODULES</p>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link className="dashboard-nav-link active" to={preview ? '/dashboard' : '/app'} aria-current="page"><Icon name="grid" /> Overview</Link>
          {peopleRoles.includes(user.role) && <Link className="dashboard-nav-link" to={preview ? '#team' : '/app/people'}><Icon name="people" /> Employees <span className="nav-count">128</span></Link>}
          <a className="dashboard-nav-link" href="#attendance"><Icon name="clock" /> Attendance</a>
          <a className="dashboard-nav-link" href="#departments"><Icon name="grid" /> Departments</a>
          <a className="dashboard-nav-link" href="#approvals"><Icon name="calendar" /> Leave & approvals <span className="nav-dot" /></a>
          <a className="dashboard-nav-link" href="#insights"><Icon name="chart" /> Reports</a>
          {user.role === 'EMPLOYEE' || user.role === 'MANAGER' ? <Link className="dashboard-nav-link" to="/app/workspace"><Icon name="people" /> My workspace</Link> : null}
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
            <span className="workspace-avatar">{workspaceName.charAt(0)}</span>
            <span><strong>{workspaceName}</strong><small>Workspace</small></span>
            <span className="workspace-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="dashboard-topbar">
          <div className="breadcrumb"><span>Admin</span><Icon name="chevron" size={14} /><strong>Overview</strong></div>
          <div className="topbar-actions">
            <label className="dashboard-search">
              <Icon name="search" size={17} />
              <input aria-label="Search people" placeholder="Search people..." value={search} onChange={(event) => setSearch(event.target.value)} />
              <kbd>⌘ K</kbd>
            </label>
              <button
                className="icon-button theme-toggle"
                type="button"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                aria-pressed={theme === 'dark'}
                onClick={toggleTheme}
              >
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
              </button>
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <Icon name="bell" />
              <span />
            </button>
            <button className="profile-button" type="button" aria-label={`Signed in as ${displayName}, ${roleLabel}`}>
              <span className="profile-avatar">{initials}</span>
              <span className="profile-copy"><strong>{displayName}</strong><small>{roleLabel}</small></span>
              <span className="profile-caret">⌄</span>
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <p className="dashboard-date">{formatToday()} <span>·</span> Admin home</p>
              <h1>{getGreeting()}, {firstName} <span className="wave">✦</span></h1>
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
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Present Today</span><span className="metric-icon metric-icon-green"><Icon name="clock" /></span></div>
              <div className="metric-value">112 <span className="metric-trend positive"><Icon name="arrow" size={13} /> 4.6%</span></div>
              <p className="metric-footnote">87.5% of your team</p>
              <div className="metric-progress"><span style={{ width: '87.5%' }} /></div>
            </article>
            <article className="metric-card" id="time-off">
              <div className="metric-top"><span className="metric-label">On leave</span><span className="metric-icon metric-icon-orange"><Icon name="calendar" /></span></div>
              <div className="metric-value">08 <span className="metric-neutral">today</span></div>
              <p className="metric-footnote">3 returning tomorrow</p>
              <div className="leave-avatars" aria-label="Three employees returning tomorrow"><span>JL</span><span>MK</span><span>+1</span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Pending approvals</span><span className="metric-icon metric-icon-purple"><Icon name="calendar" /></span></div>
              <div className="metric-value">03 <span className="metric-trend neutral-trend">Needs review</span></div>
              <p className="metric-footnote">Leave and expense requests</p>
              <div className="opening-tags"><span>2 leave</span><span>1 expense</span></div>
            </article>
          </section>

          <section className="analytics-grid" id="insights">
            <article className="panel attendance-panel" id="attendance">
              <div className="panel-heading">
                <div><h2>Attendance analytics</h2><p>Daily attendance rate</p></div>
                <div className="period-switch" role="group" aria-label="Chart time period">
                  {Object.keys(attendanceByPeriod).map((option) => (
                    <button className={period === option ? 'selected' : ''} key={option} onClick={() => setPeriod(option)} type="button" aria-pressed={period === option}>{option}</button>
                  ))}
                </div>
              </div>
              <div className="chart-legend"><span /><strong>Present</strong><small>87.5% today</small></div>
              <div className="growth-chart" role="img" aria-label={`Attendance rates range from ${chartRange} during ${period.toLowerCase()}`}>
                <div className="chart-y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
                <div className="chart-plot">
                  <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
                  <div className="chart-bars">
                    {chartData.map((item) => <div className="chart-bar-wrap" key={item.day}><div className="chart-bar" style={{ height: `${item.value}%` }} title={`${item.day}: ${item.value}% present`} /><span>{item.day}</span></div>)}
                  </div>
                </div>
              </div>
            </article>

            <article className="panel department-panel" id="departments">
              <div className="panel-heading">
                <div><h2>Department overview</h2><p>Employee distribution</p></div>
                <button className="more-button" type="button" aria-label="Department chart options">···</button>
              </div>
              <div className="department-total"><strong>128</strong><span>employees across 5 departments</span></div>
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
                <div><h2>Employees</h2><p>Your team, all in one place</p></div>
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

            <article className="panel approvals-panel" id="approvals">
              <div className="panel-heading"><div><h2>Pending approvals</h2><p>Requests waiting for your review</p></div><span className="approval-count">03 pending</span></div>
              <div className="approval-list">
                {approvals.map((approval) => (
                  <div className="approval-item" key={approval.initials}>
                    <span className={`person-avatar ${approval.color}`}>{approval.initials}</span>
                    <div className="approval-copy">
                      <strong>{approval.name}</strong>
                      <span>{approval.request}</span>
                      <small>{approval.detail}</small>
                    </div>
                    <span className="approval-status">{approval.submitted}</span>
                  </div>
                ))}
              </div>
              <a className="panel-link approval-link" href="#approvals">View approval queue <Icon name="chevron" size={15} /></a>
            </article>
          </section>
          <footer className="dashboard-footer"><span>Deshmukh Technologies EMS <i /> Admin home screen</span><span>Logo and employee data are illustrative</span></footer>
        </div>
      </main>
    </div>
  );
}
