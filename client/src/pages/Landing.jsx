import { Link, useNavigate } from 'react-router-dom';
import {
  Mic,
  Sprout,
  User,
  GraduationCap,
  FileText,
  Check,
  Bell,
} from 'lucide-react';
import { useStore } from '../hooks/useStore.js';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { HeroIllustration } from '../components/HeroIllustration.jsx';
import { ProgressSteps } from '../components/ProgressSteps.jsx';
import { CategoryCard } from '../components/CategoryCard.jsx';
import { HelpDeskBanner } from '../components/HelpDeskBanner.jsx';

export function Landing({ lang }) {
  const [drafts] = useStore('drafts', {});
  const navigate = useNavigate();
  const s = getStrings(lang).home;

  const draftEntries = Object.entries(drafts);
  const latestDraft = draftEntries.length ? draftEntries[0] : null;
  const latestScheme = latestDraft ? schemes.find((x) => x.id === latestDraft[0]) : null;
  const filledCount = latestDraft
    ? Object.values(latestDraft[1]).filter(Boolean).length
    : 0;
  const missingDocsCount = latestScheme ? latestScheme.docs.length : 0;

  const categories = [
    {
      id: 'Farming',
      icon: Sprout,
      title: s.catFarming,
      subtitle: s.catFarmingSub,
      tone: 'green',
    },
    {
      id: 'Pension',
      icon: User,
      title: s.catPension,
      subtitle: s.catPensionSub,
      tone: 'blue',
    },
    {
      id: 'Education',
      icon: GraduationCap,
      title: s.catEducation,
      subtitle: s.catEducationSub,
      tone: 'yellow',
    },
    {
      id: 'Certificates',
      icon: FileText,
      title: s.catCertificates,
      subtitle: s.catCertificatesSub,
      tone: 'peach',
    },
  ];

  const sampleQuestions = [s.q1, s.q2, s.q3];

  const askSample = (question) => {
    navigate('/assistant', { state: { prefill: question } });
  };

  return (
    <div className="home-page">
      <AppHeader title={s.title} subtitle={getStrings(lang).app.tagline} backTo="/language" />

      <div className="home-mobile-illus">
        <HeroIllustration variant="banner" />
      </div>

      {/* Tablet & Laptop Full-Width Blue Hero */}
      <section className="home-hero-desktop" aria-labelledby="hero-heading">
        <div className="home-hero-copy">
          <h1 id="hero-heading" className="hero-title-tablet">
            {s.tabletHeroTitle}
          </h1>
          <h1 className="hero-title-laptop">{s.laptopHeroTitle}</h1>
          <p className="hero-sub-tablet">{s.tabletHeroSubtitle}</p>
          <p className="hero-sub-laptop">{s.laptopHeroSubtitle}</p>
          <Link to="/assistant" className="tap-ask-outline">
            <span className="tap-ask-circle" aria-hidden="true">
              <Mic size={22} />
            </span>
            <span className="tap-ask-text">
              <strong>{s.tapAndAsk}</strong>
              <span>{s.speakInLanguage}</span>
            </span>
          </Link>
        </div>
        <div className="home-hero-art">
          <HeroIllustration variant="card" />
        </div>
      </section>

      <div className="page-body home-body">
        {/* Mobile Tap and Ask CTA */}
        <Link to="/assistant" className="tap-ask-solid">
          <span className="tap-ask-circle" aria-hidden="true">
            <Mic size={24} />
          </span>
          <span className="tap-ask-text">
            <strong>{s.tapAndAsk}</strong>
            <span>{s.speakInLanguage}</span>
          </span>
        </Link>

        {/* Categories: 2x2 on Mobile, 4-in-row on Tablet & Laptop */}
        <section className="home-cats-section" aria-label="Service categories">
          <div className="cats-grid">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                to={`/schemes?cat=${encodeURIComponent(cat.id)}`}
                icon={cat.icon}
                title={cat.title}
                subtitle={cat.subtitle}
                tone={cat.tone}
              />
            ))}
          </div>
        </section>

        {/* Middle Grid: Continue Application | Updates (Laptop) | People Can Ask */}
        <div className="home-mid-grid">
          <section className="ms-card home-continue-card" aria-labelledby="continue-heading">
            <h2 id="continue-heading" className="card-heading-laptop">
              {s.yourApp}
            </h2>
            {latestDraft && latestScheme ? (
              <Link to={`/apply/${latestScheme.id}`} className="continue-link-box">
                <strong className="continue-title">{s.continueApp}</strong>
                <span className="continue-meta">
                  {latestScheme.name} · {filledCount}/4 {s.readyToReview.toLowerCase()}
                  {missingDocsCount > 0 ? ` · ${missingDocsCount} ${s.docsMissing}` : ''}
                </span>
                <ProgressSteps step={filledCount >= 4 ? 3 : 2} lang={lang} />
              </Link>
            ) : (
              <div className="continue-empty">
                <strong className="continue-title">{s.continueApp}</strong>
                <p className="note">{s.noDraftsYet}</p>
                <ProgressSteps step={1} lang={lang} />
              </div>
            )}
          </section>

          <section className="ms-card home-updates-card" aria-labelledby="updates-heading">
            <h2 id="updates-heading">{s.updatesForYou}</h2>
            <div className="updates-empty">
              <span className="list-row-icon tone-peach" aria-hidden="true">
                <Bell size={18} />
              </span>
              <p className="note">{s.noUpdates}</p>
            </div>
          </section>

          <section className="ms-card home-people-ask-card" aria-labelledby="people-ask-heading">
            <h2 id="people-ask-heading">{s.peopleCanAsk}</h2>
            <div className="ask-pills">
              {sampleQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="ask-pill"
                  onClick={() => askSample(q)}
                >
                  <Mic size={16} aria-hidden="true" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* How It Works (Tablet & Laptop) */}
        <section className="ms-card home-how-card" aria-labelledby="how-heading">
          <h2 id="how-heading">{s.howItWorks}</h2>
          <div className="how-steps-grid">
            <div className="how-step-item">
              <span className="list-row-icon tone-blue" aria-hidden="true">
                <Mic size={18} />
              </span>
              <div>
                <strong>{s.how1Title}</strong>
                <p className="note">{s.how1Sub}</p>
              </div>
            </div>
            <div className="how-step-item">
              <span className="list-row-icon tone-green" aria-hidden="true">
                <Check size={18} />
              </span>
              <div>
                <strong>{s.how2Title}</strong>
                <p className="note">{s.how2Sub}</p>
              </div>
            </div>
            <div className="how-step-item">
              <span className="list-row-icon tone-yellow" aria-hidden="true">
                <FileText size={18} />
              </span>
              <div>
                <strong>{s.how3Title}</strong>
                <p className="note">{s.how3Sub}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="home-tablet-banner">
          <HelpDeskBanner lang={lang} />
        </div>
      </div>
    </div>
  );
}
