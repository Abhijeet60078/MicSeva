import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getLanguage } from '../data/languages.js';
import { getStrings } from '../i18n/index.js';

export function AppHeader({ title, subtitle, backTo = '/' }) {
  const navigate = useNavigate();
  const { lang, dark, toggleDark } = useApp();
  const activeLang = getLanguage(lang);
  const strings = getStrings(lang).app;

  const handleBack = () => {
    if (backTo === 'history') {
      navigate(-1);
    } else if (backTo) {
      navigate(backTo);
    }
  };

  return (
    <header className="ms-header">
      {backTo ? (
        <button
          type="button"
          className="ms-back-btn"
          onClick={handleBack}
          aria-label={strings.back}
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>
      ) : (
        <span className="ms-back-spacer" aria-hidden="true" />
      )}
      <div className="ms-header-text">
        <h1 className="ms-header-title">{title}</h1>
        {subtitle && <p className="ms-header-sub">{subtitle}</p>}
      </div>

      <div className="ms-header-actions">
        <Link
          to="/language"
          className="ms-header-icon-btn"
          aria-label={strings.changeLanguage}
          title={activeLang.native}
        >
          <Globe size={20} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="ms-header-icon-btn"
          onClick={toggleDark}
          aria-pressed={dark}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
