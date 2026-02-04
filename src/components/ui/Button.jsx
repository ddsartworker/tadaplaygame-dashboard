import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  className = '',
  ...props
}) {
  const classNames = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth && 'btn-full',
    loading && 'btn-loading',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="btn-spinner" />}
      {Icon && iconPosition === 'left' && !loading && <Icon size={size === 'sm' ? 14 : 18} />}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && !loading && <Icon size={size === 'sm' ? 14 : 18} />}
    </button>
  );
}
