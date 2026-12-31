import { Headphones } from 'lucide-react';
import { getStrings } from '../i18n/index.js';

export function HelpDeskBanner({ lang = 'en-IN' }) {
  const s = getStrings(lang).help;
  return (
    <section className="help-desk-banner" aria-label={s.bannerTitle}>
      <span className="help-desk-badge" aria-hidden="true">
        <Headphones size={22} />
      </span>
      <div className="help-desk-text">
        <strong>{s.bannerTitle}</strong>
        <span>{s.bannerSub}</span>
      </div>
    </section>
  );
}
