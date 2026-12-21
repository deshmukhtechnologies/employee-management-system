export function StatusCard({ title, children, className = '', badge, ariaLive }) {
  const classes = ['status-card', className].filter(Boolean).join(' ');

  return (
    <section className={classes} aria-live={ariaLive}>
      <div className="status-indicator" aria-hidden="true" />
      <div className="status-copy">
        <h2>{title}</h2>
        {children}
      </div>
      {badge && <span className="status-badge">{badge}</span>}
    </section>
  );
}
