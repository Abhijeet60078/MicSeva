import { useState } from 'react';
import {
  Headphones,
  Mic,
  FileText,
  Shield,
  Phone,
  Volume2,
} from 'lucide-react';
import { getStrings } from '../i18n/index.js';
import { speak } from '../utils/speech.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { ListRow } from '../components/ListRow.jsx';

export function Help({ lang = 'en-IN' }) {
  const s = getStrings(lang).help;
  const [openKey, setOpenKey] = useState(null);
  const [playing, setPlaying] = useState(false);

  const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));

  const handleAudioGuide = () => {
    if (playing) {
      speechSynthesis?.cancel();
      setPlaying(false);
      return;
    }
    const text = `${s.howToSpeak}. ${s.howToSpeakDetail} ${s.documentsDetail} ${s.privacyDetail}`;
    setPlaying(true);
    speak(text, lang);
  };

  const items = [
    {
      key: 'speak',
      icon: Mic,
      title: s.howToSpeak,
      subtitle: s.howToSpeakSub,
      detail: s.howToSpeakDetail,
    },
    {
      key: 'docs',
      icon: FileText,
      title: s.documents,
      subtitle: s.documentsSub,
      detail: s.documentsDetail,
    },
    {
      key: 'privacy',
      icon: Shield,
      title: s.privacy,
      subtitle: s.privacySub,
      detail: s.privacyDetail,
    },
    {
      key: 'desk',
      icon: Phone,
      title: s.helpDesk,
      subtitle: s.helpDeskUnconfigured,
      detail: s.helpDeskUnconfigured,
    },
  ];

  return (
    <div className="help-page">
      <AppHeader title={s.title} subtitle={s.subtitle} backTo="/" />

      <div className="status-hero status-hero-peach">
        <span className="status-hero-circle" aria-hidden="true">
          <Headphones size={26} />
        </span>
      </div>

      <div className="page-body help-body">
        <div className="help-grid">
          {items.map((item) => (
            <div key={item.key} className="help-card-item">
              <ListRow
                icon={item.icon}
                iconTone="blue"
                title={item.title}
                subtitle={item.subtitle}
                onClick={() => toggle(item.key)}
              />
              {openKey === item.key && (
                <p className="help-detail-drawer note">{item.detail}</p>
              )}
            </div>
          ))}

          <div className="help-card-item">
            <ListRow
              icon={Volume2}
              iconTone="blue"
              title={playing ? s.stopGuide : s.listenTitle}
              subtitle={s.listenSub}
              onClick={handleAudioGuide}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
