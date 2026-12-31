import { useNavigate } from 'react-router-dom';
import { languages } from '../data/languages.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { HeroIllustration } from '../components/HeroIllustration.jsx';

export function LanguagePage({ lang, setLang }) {
  const navigate = useNavigate();
  const s = getStrings(lang).language;

  return (
    <div className="lang-page">
      <AppHeader title={s.title} subtitle={s.subtitle} backTo="history" />

      <div className="lang-hero-wrap">
        <HeroIllustration variant="banner" />
      </div>

      <div className="lang-card-shell">
        <div className="lang-list-card">
          <div className="lang-tablet-head">
            <h2>{s.title}</h2>
            <p className="note">{s.subtitle}</p>
          </div>

          <div className="lang-radio-list" role="radiogroup" aria-label={s.radioGroupLabel}>
            {languages.map((item) => {
              const selected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`lang-radio-row${selected ? ' is-selected' : ''}`}
                  onClick={() => setLang(item.code)}
                >
                  <span className="lang-radio-labels">
                    <span
                      className="lang-radio-native"
                      lang={item.lang}
                      dir={item.dir}
                    >
                      {item.native}
                    </span>
                    {item.english && (
                      <span className="lang-radio-english">{item.english}</span>
                    )}
                  </span>
                  <span className="lang-radio-circle" aria-hidden="true">
                    {selected && <span className="lang-radio-dot" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lang-continue-bar">
            <button
              type="button"
              className="btn primary btn-full"
              onClick={() => navigate('/')}
            >
              {s.continue}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
