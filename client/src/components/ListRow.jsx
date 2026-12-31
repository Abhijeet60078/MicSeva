import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function ListRow({
  to,
  onClick,
  icon: Icon,
  iconTone = 'neutral',
  title,
  subtitle,
  showChevron = true,
  className = '',
}) {
  const inner = (
    <>
      {Icon && (
        <span className={`list-row-icon tone-${iconTone}`} aria-hidden="true">
          <Icon size={20} />
        </span>
      )}
      <span className="list-row-body">
        <span className="list-row-title">{title}</span>
        {subtitle && <span className="list-row-sub">{subtitle}</span>}
      </span>
      {showChevron && <ChevronRight size={20} className="list-row-chevron" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`list-row ${className}`.trim()}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`list-row list-row-btn ${className}`.trim()}>
        {inner}
      </button>
    );
  }

  return <div className={`list-row ${className}`.trim()}>{inner}</div>;
}
