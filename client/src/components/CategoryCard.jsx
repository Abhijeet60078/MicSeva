import { Link } from 'react-router-dom';

export function CategoryCard({ to, icon: Icon, title, subtitle, tone = 'green' }) {
  return (
    <Link to={to} className={`cat-card cat-tone-${tone}`}>
      <span className="cat-icon-circle" aria-hidden="true">
        <Icon size={22} />
      </span>
      <span className="cat-card-title">{title}</span>
      <span className="cat-card-sub">{subtitle}</span>
    </Link>
  );
}
