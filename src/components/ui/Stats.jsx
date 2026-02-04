import './Stats.css';

export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  className = '',
}) {
  return (
    <div className={`stats-card ${className}`}>
      <div className="stats-card-header">
        <span className="stats-card-title">{title}</span>
        {Icon && (
          <div className="stats-card-icon">
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="stats-card-value">{value}</div>
      {trend && (
        <div className={`stats-card-trend stats-trend-${trend}`}>
          <span>{trend === 'up' ? '+' : ''}{trendValue}</span>
          <span className="stats-trend-label">rispetto al mese scorso</span>
        </div>
      )}
    </div>
  );
}

export function StatsGrid({ children, columns = 4, className = '' }) {
  return (
    <div
      className={`stats-grid ${className}`}
      style={{ '--stats-columns': columns }}
    >
      {children}
    </div>
  );
}
