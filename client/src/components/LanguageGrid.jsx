import { Check } from 'lucide-react';
import { languages } from '../data/languages.js';

export function LanguageGrid({ lang, setLang }) {
  return (
    <section id="language-grid" className="lang-section" aria-labelledby="lang-grid-title">
      <div className="section-head">
        <h2 id="lang-grid-title">Choose your language</h2>
        <p className="note">Voice &amp; text support across Indian languages</p>
      </div>
      <div className="lang-grid" role="group" aria-label="Voice language selection">
        {languages.map((item) => {
          const active = lang === item.code;
          return (
            <button
              key={item.code}
              type="button"
              className={`lang-tile${active ? ' is-active' : ''}`}
              aria-pressed={active}
              onClick={() => setLang(item.code)}
            >
              <span className="lang-native" lang={item.lang}>
                {item.native}
              </span>
              <span className="lang-english">{item.english}</span>
              {active && (
                <span className="lang-badge" aria-hidden="true">
                  <Check size={14} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
