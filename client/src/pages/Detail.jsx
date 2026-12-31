import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Check,
  Volume2,
  Headphones,
  Mic,
  CreditCard,
  FileText,
  Landmark,
  Bell,
} from 'lucide-react';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { speak } from '../utils/speech.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { HeroIllustration } from '../components/HeroIllustration.jsx';
import { ProgressSteps } from '../components/ProgressSteps.jsx';
import { ListRow } from '../components/ListRow.jsx';
import { HelpDeskBanner } from '../components/HelpDeskBanner.jsx';

export function Detail({ lang = 'en-IN' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const s = schemes.find((x) => x.id === id);
  const t = getStrings(lang);
  const a = t.answer;
  const h = t.home;
  const [speaking, setSpeaking] = useState(false);

  if (!s) return <p className="page-body">Scheme not found.</p>;

  const handleListen = () => {
    if (speaking) {
      speechSynthesis?.cancel();
      setSpeaking(false);
      return;
    }
    const text =
      lang === 'hi-IN'
        ? `${s.hi}. ${s.benefit}. ${s.who}.`
        : `${s.name}. ${s.benefit}. ${s.who}.`;
    setSpeaking(true);
    speak(text, lang);
  };

  const docIcons = [CreditCard, FileText, Landmark, FileText];

  return (
    <div className="answer-page">
      <AppHeader title={s.cat} subtitle={a.title} backTo="history" />

      {/* Mobile Green Status Banner */}
      <div className="status-hero status-hero-green">
        <span className="status-hero-circle" aria-hidden="true">
          <Check size={28} />
        </span>
      </div>

      {/* Tablet Hero Illustration */}
      <div className="answer-tablet-illus">
        <HeroIllustration variant="card" />
      </div>

      {/* Laptop Blue Hero */}
      <section className="home-hero-desktop answer-laptop-hero" aria-labelledby="answer-hero-title">
        <div className="home-hero-copy">
          <h1 id="answer-hero-title">
            {s.cat}: {a.title.toLowerCase()}
          </h1>
          <p>
            {a.eligibleTitle}: <strong>{s.name}</strong>, {a.eligibleSub}
          </p>
          <Link to="/assistant" className="tap-ask-outline">
            <span className="tap-ask-circle" aria-hidden="true">
              <Mic size={22} />
            </span>
            <span className="tap-ask-text">
              <strong>{h.tapAndAsk}</strong>
              <span>{h.speakInLanguage}</span>
            </span>
          </Link>
        </div>
        <div className="home-hero-art">
          <HeroIllustration variant="card" />
        </div>
      </section>

      <div className="page-body answer-body">
        <div className="answer-mobile-progress">
          <ProgressSteps step={2} lang={lang} />
        </div>

        <div className="answer-grid">
          {/* Primary Answer Card */}
          <section className="ms-card answer-main-card" aria-labelledby="ans-heading">
            <h2 id="ans-heading" className="card-heading-laptop">
              {a.yourAnswer}
            </h2>
            <div className="answer-laptop-progress">
              <ProgressSteps step={2} lang={lang} />
            </div>

            <div className="elig-banner">
              <strong>{a.eligibleTitle}</strong>
              <p>
                {s.name} — {s.who}. {s.benefit}.
              </p>
            </div>

            {/* Mobile-only compact docs list (hidden on tablet/laptop where Keep these ready is shown once) */}
            <div className="answer-docs-mobile">
              <h3>{a.docsTitle}</h3>
              <ul className="plain-doc-list">
                {s.docs.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="answer-source-block">
              <h3>{a.sourceTitle}</h3>
              <p className="note">{a.sourceNote}</p>
              <p className="source-url">
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.url}
                </a>
              </p>
            </div>

            {/* Mobile list-row actions */}
            <div className="answer-mobile-rows">
              <ListRow
                icon={Volume2}
                iconTone="blue"
                title={speaking ? a.stopAudio : a.listenTitle}
                subtitle={a.listenSub}
                onClick={handleListen}
              />
              <ListRow
                icon={Headphones}
                iconTone="blue"
                title={a.notSureTitle}
                subtitle={a.notSureSub}
                to="/help"
              />
            </div>

            <div className="answer-cta-row">
              <button
                type="button"
                className="btn outline answer-listen-btn"
                onClick={handleListen}
              >
                <Volume2 size={18} aria-hidden="true" />
                <span>{speaking ? a.stopAudio : a.listenTitle}</span>
              </button>
              <Link to={`/apply/${s.id}`} className="btn primary answer-start-btn">
                {a.startApp}
              </Link>
            </div>
          </section>

          {/* Keep These Ready (Shown ONCE on Tablet & Laptop — fixes mockup duplication) */}
          <section className="ms-card answer-docs-card" aria-labelledby="keep-ready-heading">
            <h2 id="keep-ready-heading">{a.keepReady}</h2>
            <div className="ready-docs-list">
              {s.docs.map((doc, idx) => {
                const Icon = docIcons[idx % docIcons.length];
                return (
                  <div key={doc} className="ready-doc-row">
                    <span className="list-row-icon tone-green" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="ready-doc-name">{doc}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Tablet: People can ask | Laptop: Updates for you */}
          <section className="ms-card answer-people-card" aria-labelledby="ans-people-heading">
            <h2 id="ans-people-heading">{h.peopleCanAsk}</h2>
            <div className="ask-pills">
              {[h.q1, h.q2, h.q3].map((q) => (
                <button
                  key={q}
                  type="button"
                  className="ask-pill"
                  onClick={() => navigate('/assistant', { state: { prefill: q } })}
                >
                  <Mic size={16} aria-hidden="true" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ms-card answer-updates-card" aria-labelledby="ans-updates-heading">
            <h2 id="ans-updates-heading">{h.updatesForYou}</h2>
            <div className="updates-empty">
              <span className="list-row-icon tone-peach" aria-hidden="true">
                <Bell size={18} />
              </span>
              <p className="note">{h.noUpdates}</p>
            </div>
          </section>
        </div>

        {/* How it works + Help desk banner on Tablet & Laptop */}
        <section className="ms-card home-how-card" aria-labelledby="ans-how-heading">
          <h2 id="ans-how-heading">{h.howItWorks}</h2>
          <div className="how-steps-grid">
            <div className="how-step-item">
              <span className="list-row-icon tone-blue" aria-hidden="true">
                <Mic size={18} />
              </span>
              <div>
                <strong>{h.how1Title}</strong>
                <p className="note">{h.how1Sub}</p>
              </div>
            </div>
            <div className="how-step-item">
              <span className="list-row-icon tone-green" aria-hidden="true">
                <Check size={18} />
              </span>
              <div>
                <strong>{h.how2Title}</strong>
                <p className="note">{h.how2Sub}</p>
              </div>
            </div>
            <div className="how-step-item">
              <span className="list-row-icon tone-yellow" aria-hidden="true">
                <FileText size={18} />
              </span>
              <div>
                <strong>{h.how3Title}</strong>
                <p className="note">{h.how3Sub}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="answer-banner-wrap">
          <HelpDeskBanner lang={lang} />
        </div>
      </div>
    </div>
  );
}
