import { Link } from 'react-router-dom';
import { Folder, AlertTriangle, FileText, Check } from 'lucide-react';
import { useStore } from '../hooks/useStore.js';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { ListRow } from '../components/ListRow.jsx';

export function Dashboard({ lang = 'en-IN' }) {
  const [d] = useStore('drafts', {});
  const s = getStrings(lang).drafts;
  const h = getStrings(lang).home;
  const entries = Object.entries(d);

  const getStatus = (data, scheme) => {
    if (data._downloaded) {
      return { icon: Check, tone: 'blue', label: s.downloaded };
    }
    const filled = ['name', 'mobile', 'village', 'district'].filter((k) =>
      String(data[k] || '').trim()
    ).length;
    if (filled >= 4) {
      return { icon: FileText, tone: 'blue', label: s.readyToReview };
    }
    const missing = scheme ? scheme.docs.length : 1;
    return {
      icon: AlertTriangle,
      tone: 'yellow',
      label: missing === 1 ? h.docMissingOne : `${missing} ${h.docsMissing}`,
    };
  };

  return (
    <div className="drafts-page">
      <AppHeader title={s.title} subtitle={s.subtitle} backTo="/" />

      <div className="status-hero status-hero-yellow">
        <span className="status-hero-circle" aria-hidden="true">
          <Folder size={26} />
        </span>
      </div>

      <div className="page-body drafts-body">
        {entries.length ? (
          <div className="drafts-collection">
            {entries.map(([id, data]) => {
              const scheme = schemes.find((x) => x.id === id);
              const status = getStatus(data, scheme);
              return (
                <ListRow
                  key={id}
                  to={`/apply/${id}`}
                  icon={status.icon}
                  iconTone={status.tone}
                  title={scheme?.name || id}
                  subtitle={status.label}
                  className="draft-row-card"
                />
              );
            })}
          </div>
        ) : (
          <div className="ms-card drafts-empty">
            <h2>{s.emptyTitle}</h2>
            <p className="note">{s.emptySub}</p>
          </div>
        )}

        <div className="drafts-cta-wrap">
          <Link to="/assistant" className="btn primary btn-full">
            {s.startNew}
          </Link>
        </div>
      </div>
    </div>
  );
}
