import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Mic, Send } from 'lucide-react';
import { useStore } from '../hooks/useStore.js';
import { useVoice } from '../hooks/useVoice.js';
import { speak } from '../utils/speech.js';
import { Wave } from '../components/Wave.jsx';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { HeroIllustration } from '../components/HeroIllustration.jsx';

export function Assistant({ lang }) {
  const hi = lang === 'hi-IN';
  const s = getStrings(lang).voice;
  const navigate = useNavigate();
  const location = useLocation();
  const [chat, setChat] = useStore('chat', []);
  const [heard, setHeard] = useState('');
  const [matchedIds, setMatchedIds] = useState([]);
  const [q, setQ] = useState('');

  const matchSchemes = (text) => {
    const t = text.toLowerCase();
    return schemes.filter(
      (item) =>
        (/किसान|farm|kisan|crop|फसल|कृषि|விவசாய|రైతు|শেত|ખેડૂત|ರೈತ/.test(t) &&
          item.cat === 'Farming') ||
        (/pension|पेंशन|ओल्ड|பென்ஷன்/.test(t) && item.cat === 'Pension') ||
        (/health|स्वास्थ्य|इलाज|ayushman|आयुष्मान|ஆயுஷ்மான்/.test(t) &&
          item.cat === 'Health')
    );
  };

  const ask = (text) => {
    if (!text.trim()) return;
    const found = matchSchemes(text);
    const ids = found.map((x) => x.id);
    const a = found.length
      ? (hi ? 'ये योजनाएँ मिलीं: ' : 'I found: ') +
        found.map((x) => (hi ? x.hi : x.name)).join(', ')
      : hi
        ? 'किसान, पेंशन या स्वास्थ्य के बारे में पूछें।'
        : 'Ask about farming, pension or health.';
    setHeard(text);
    setMatchedIds(ids);
    setChat((c) => [...c, { me: 1, text }, { text: a, ids }]);
    setQ('');
    speak(a, lang);
  };

  useEffect(() => {
    if (location.state?.prefill) {
      ask(location.state.prefill);
    }
  }, [location.state]);

  const v = useVoice(lang, ask);

  const handleConfirm = () => {
    if (matchedIds.length > 0) {
      navigate(`/scheme/${matchedIds[0]}`, { state: { heard } });
    } else {
      navigate('/schemes');
    }
  };

  return (
    <div className="voice-page">
      <AppHeader
        title={v.on ? s.title : s.tapToSpeak}
        subtitle={s.subtitle}
        backTo="/"
      />

      <div className="voice-mobile-illus">
        <HeroIllustration variant="banner" />
      </div>

      <div className="page-body voice-body">
        <div className="voice-center-stage">
          <button
            type="button"
            className={`voice-mic-circle${v.on ? ' is-listening' : ''}`}
            onClick={v.start}
            disabled={v.on}
            aria-label={s.tapToSpeak}
          >
            <Mic size={40} aria-hidden="true" />
          </button>

          <p role="status" className="voice-status-text">
            {v.err || (v.on ? s.listening : s.tapToSpeak)}
          </p>

          <Wave on={v.on} />

          <form
            className="voice-text-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label={s.typePlaceholder}
              placeholder={s.typePlaceholder}
            />
            <button type="submit" className="btn primary" aria-label={s.send}>
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
        </div>

        <section className="ms-card voice-heard-card" aria-live="polite">
          <h2 className="voice-heard-label">{s.weHeard}</h2>
          {heard ? (
            <>
              <p className="voice-heard-quote">“{heard}”</p>
              {matchedIds.length > 1 && (
                <div className="voice-multi-links">
                  {matchedIds.map((id) => {
                    const item = schemes.find((x) => x.id === id);
                    return item ? (
                      <Link key={id} to={`/scheme/${id}`} className="text-link">
                        {item.name}
                      </Link>
                    ) : null;
                  })}
                </div>
              )}
            </>
          ) : (
            <p className="note">{s.emptyPrompt}</p>
          )}

          <div className="voice-actions">
            <button
              type="button"
              className="btn primary btn-full"
              disabled={!heard}
              onClick={handleConfirm}
            >
              {s.yesCorrect}
            </button>
            <button
              type="button"
              className="btn outline btn-full"
              onClick={() => {
                speechSynthesis?.cancel();
                v.start();
              }}
            >
              {s.speakAgain}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
