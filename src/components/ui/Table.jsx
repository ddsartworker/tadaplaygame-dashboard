import './Table.css';

export function Table({ children, className = '' }) {
  return (
    <div className={`table-container ${className}`}>
      <table className="table">
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }) {
  return <thead className="table-header">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="table-body">{children}</tbody>;
}

export function TableRow({ children, onClick, hoverable = true }) {
  return (
    <tr
      className={`table-row ${hoverable ? 'table-row-hoverable' : ''} ${onClick ? 'table-row-clickable' : ''}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, align = 'left', width }) {
  return (
    <th className={`table-head table-align-${align}`} style={{ width }}>
      {children}
    </th>
  );
}

export function TableCell({ children, align = 'left' }) {
  return (
    <td className={`table-cell table-align-${align}`}>
      {children}
    </td>
  );
}

export function TableEmpty({ message = 'Nessun dato disponibile', colSpan = 1 }) {
  return (
    <tr>
      <td colSpan={colSpan} className="table-empty">
        {message}
      </td>
    </tr>
  );
}
