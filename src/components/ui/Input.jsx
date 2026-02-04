import './Input.css';

export function Input({
  label,
  error,
  hint,
  icon: Icon,
  type = 'text',
  id,
  className = '',
  ...props
}) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className={`input-container ${error ? 'input-error' : ''} ${Icon ? 'input-with-icon' : ''}`}>
        {Icon && <Icon size={18} className="input-icon" />}
        <input
          type={type}
          id={inputId}
          className="input"
          {...props}
        />
      </div>
      {hint && !error && <span className="input-hint">{hint}</span>}
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  hint,
  id,
  rows = 4,
  className = '',
  ...props
}) {
  const inputId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className={`input-container ${error ? 'input-error' : ''}`}>
        <textarea
          id={inputId}
          className="input textarea"
          rows={rows}
          {...props}
        />
      </div>
      {hint && !error && <span className="input-hint">{hint}</span>}
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
}

export function Select({
  label,
  error,
  options = [],
  placeholder,
  id,
  className = '',
  ...props
}) {
  const inputId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className={`input-container ${error ? 'input-error' : ''}`}>
        <select id={inputId} className="input select" {...props}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
}
