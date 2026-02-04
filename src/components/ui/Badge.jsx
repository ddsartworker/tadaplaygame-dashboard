import './Badge.css';

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}) {
  const classNames = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={classNames} {...props}>
      {children}
    </span>
  );
}

// Preset status badges
export function StatusBadge({ status }) {
  const statusConfig = {
    pending: { label: 'In Attesa', variant: 'warning' },
    processing: { label: 'In Lavorazione', variant: 'info' },
    shipped: { label: 'Spedito', variant: 'primary' },
    delivered: { label: 'Consegnato', variant: 'success' },
    cancelled: { label: 'Annullato', variant: 'danger' },
    active: { label: 'Attivo', variant: 'success' },
    inactive: { label: 'Inattivo', variant: 'default' },
    activated: { label: 'Attivato', variant: 'success' },
    not_activated: { label: 'Non Attivato', variant: 'warning' },
  };

  const config = statusConfig[status] || { label: status, variant: 'default' };

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
