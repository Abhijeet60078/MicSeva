import { useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Home, Mic, FileText, HelpCircle, Moon, Sun, Globe } from 'lucide-react';
import { useStore } from './hooks/useStore.js';
import { AppContext } from './context/AppContext.jsx';
import { languages, getLanguage } from './data/languages.js';
import { getStrings } from './i18n/index.js';
import { Landing } from './pages/Landing.jsx';
import { LanguagePage } from './pages/LanguagePage.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Assistant } from './pages/Assistant.jsx';
import { Schemes } from './pages/Schemes.jsx';
import { Detail } from './pages/Detail.jsx';
import { Eligibility } from './pages/Eligibility.jsx';
import { Apply } from './pages/Apply.jsx';
import { Help } from './pages/Help.jsx';

function AppShell() {
  const [lang, setLang] = useStore('lang', 'en-IN');
  const [dark, setDark] = useStore('dark', false);
  const [saved, setSaved] = useStore('saved', []);
  const location = useLocation();

  const toggle = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const toggleDark = () => setDark((d) => !d);

  useEffect(() => {
    const active = getLanguage(lang);
    document.documentElement.lang = active.lang;
    document.documentElement.dir = active.dir || 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const activeLang = getLanguage(lang);
  const strings = getStrings(lang).app;
  const isLanguageRoute = location.pathname === '/language';

  const navItems = [
    { to: '/', icon: Home, label: strings.navHome, end: true },
    { to: '/assistant', icon: Mic, label: strings.navSpeak },
    { to: '/drafts', icon: FileText, label: strings.navDrafts },
    { to: '/help', icon: HelpCircle, label: strings.navHelp },
  ];

  return (
    <AppContext.Provider value={{ lang, setLang, dark, toggleDark }}>
      <div className={`app-shell${isLanguageRoute ? ' is-language-screen' : ''}`}>
        {/* Laptop Top Nav (1200px+) */}
        <header className="laptop-top-nav">
          <div className="laptop-top-inner">
            <Link to="/" className="laptop-logo">
              {strings.brand}
            </Link>
            <nav className="laptop-nav-links" aria-label="Primary">
              {navItems.map(({ to, label, end }) => (
                <NavLink key={to} to={to} end={end} className="laptop-nav-link">
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="laptop-top-controls">
              <label className="laptop-lang-select-wrap">
                <Globe size={16} aria-hidden="true" />
                <select
                  className="laptop-lang-select"
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  aria-label={strings.changeLanguage}
                >
                  {languages.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.native}{item.english ? ` (${item.english})` : ''}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleDark}
                aria-pressed={dark}
                aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={dark ? 'Light mode' : 'Dark mode'}
              >
                {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Bottom Nav (<768px) & Tablet Left Side Rail (768-1199px) */}
        <nav className="app-nav" aria-label="Primary">
          <ul className="nav-list">
            {navItems.map(({ to, icon: Icon, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="nav-link">
                  <Icon size={22} aria-hidden="true" />
                  <span className="nav-label">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="rail-utils">
            <Link
              to="/language"
              className="rail-util-btn"
              aria-label={strings.changeLanguage}
              title={activeLang.native}
            >
              <Globe size={20} aria-hidden="true" />
              <span className="nav-label">{activeLang.native}</span>
            </Link>
            <button
              type="button"
              className="rail-util-btn"
              onClick={toggleDark}
              aria-pressed={dark}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
              <span className="nav-label">{dark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </nav>

        <main className="app-main">
          <div className="main-inner">
            <Routes>
              <Route path="/" element={<Landing lang={lang} />} />
              <Route path="/language" element={<LanguagePage lang={lang} setLang={setLang} />} />
              <Route path="/drafts" element={<Dashboard lang={lang} />} />
              <Route path="/dashboard" element={<Dashboard lang={lang} />} />
              <Route path="/assistant" element={<Assistant lang={lang} />} />
              <Route path="/help" element={<Help lang={lang} />} />
              <Route path="/schemes" element={<Schemes saved={saved} toggle={toggle} lang={lang} />} />
              <Route path="/scheme/:id" element={<Detail lang={lang} />} />
              <Route path="/eligibility" element={<Eligibility />} />
              <Route path="/apply/:id" element={<Apply key={location.hash} lang={lang} />} />
            </Routes>
          </div>
        </main>
      </div>
    </AppContext.Provider>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
