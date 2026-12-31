import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import {
  FileText,
  Mic,
  CheckCircle2,
  AlertTriangle,
  Circle,
} from 'lucide-react';
import { useStore } from '../hooks/useStore.js';
import { useVoice } from '../hooks/useVoice.js';
import { speak } from '../utils/speech.js';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';
import { ProgressSteps } from '../components/ProgressSteps.jsx';

export function Apply({ lang }) {
  const { id } = useParams();
  const s = schemes.find((x) => x.id === id);
  const r = getStrings(lang).review;
  const [all, setAll] = useStore('drafts', {});
  const [cur, setCur] = useState('');
  const [ok, setOk] = useState(false);
  const [files, setFiles] = useState({});
  const [msg, setMsg] = useState('');
  const [warnMissing, setWarnMissing] = useState(false);
  const fileRefs = useRef({});

  const fields = [
    ['name', 'Full name', 'आपका पूरा नाम क्या है?'],
    ['mobile', 'Mobile number', 'आपका मोबाइल नंबर क्या है?'],
    ['village', 'Village or city', 'आपका गाँव या शहर कौन सा है?'],
    ['district', 'District', 'आपका ज़िला कौन सा है?'],
  ];

  const d = all[id] || {};
  const set = (k, val) => {
    setOk(false);
    setAll((a) => ({ ...a, [id]: { ...a[id], [k]: val } }));
  };
  const v = useVoice(lang, (t) => set(cur, t));

  if (!s) return <p className="page-body">Scheme not found.</p>;

  const valid =
    fields.every(([k]) => String(d[k] || '').trim()) &&
    /^[6-9]\d{9}$/.test(String(d.mobile || '').replace(/\s/g, ''));

  const addedCount = s.docs.filter((doc) => Boolean(files[doc])).length;
  const missingDocs = s.docs.filter((doc) => !files[doc]);
  const missingCount = missingDocs.length;

  const triggerDownload = () => {
    setWarnMissing(false);
    setAll((a) => ({ ...a, [id]: { ...a[id], _downloaded: true } }));
    window.print();
  };

  const handleApproveDownload = () => {
    if (!valid || !ok) return;
    if (missingCount > 0) {
      setWarnMissing(true);
      return;
    }
    triggerDownload();
  };

  const focusFirstMissingDoc = () => {
    if (missingDocs.length > 0) {
      fileRefs.current[missingDocs[0]]?.click();
    }
  };

  return (
    <div className="review-page">
      <AppHeader title={r.title} subtitle={r.subtitle} backTo="history" />

      <div className="status-hero status-hero-blue">
        <span className="status-hero-circle" aria-hidden="true">
          <FileText size={26} />
        </span>
      </div>

      <div className="page-body review-body">
        <ProgressSteps step={3} lang={lang} />

        <div className="review-grid">
          {/* Left Column: Summary & Editable Details */}
          <section className="ms-card review-details-card" aria-labelledby="review-details-head">
            <h2 id="review-details-head" className="visually-hidden">
              {r.applicant}
            </h2>

            <div className="review-summary-rows">
              <div className="review-summary-row">
                <strong>{r.applicant}</strong>
                <span>{d.name || '—'}</span>
              </div>
              <div className="review-summary-row">
                <strong>{r.villageDistrict}</strong>
                <span>
                  {[d.village, d.district].filter(Boolean).join(', ') || '—'}
                </span>
              </div>
              <div className="review-summary-row">
                <strong>{r.scheme}</strong>
                <span>{s.name}</span>
              </div>
            </div>

            <div className="review-form-fields">
              <p role="status" className="note">
                {v.err || (v.on ? 'Listening…' : '')}
              </p>
              {fields.map(([k, l, h]) => (
                <label key={k} className="field-label">
                  <span>{l}</span>
                  <span className="field-row">
                    <input
                      value={d[k] || ''}
                      onChange={(e) => set(k, e.target.value)}
                      className={d[k] ? '' : 'missing'}
                    />
                    <button
                      type="button"
                      className="round no-print"
                      aria-label={`Speak ${l}`}
                      onClick={() => {
                        setCur(k);
                        speak(lang === 'hi-IN' ? h : l, lang);
                        setTimeout(v.start, 1800);
                      }}
                    >
                      <Mic size={18} aria-hidden="true" />
                    </button>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Right Column: Attached Documents & Approval Actions */}
          <section className="review-docs-col" aria-labelledby="docs-status-head">
            <div
              className={`attached-banner${missingCount > 0 ? ' is-warning' : ' is-complete'}`}
            >
              <strong id="docs-status-head">{r.attachedDocs}</strong>
              <span>
                {addedCount} {r.added} · {missingCount} {r.missing}
              </span>
            </div>

            <div className="ms-card checklist-card">
              <div className="checklist-items">
                {s.docs.map((doc) => {
                  const attached = Boolean(files[doc]);
                  return (
                    <label
                      key={doc}
                      className={`checklist-item${attached ? ' is-attached' : ''}`}
                    >
                      <span className="checklist-title">
                        {attached ? (
                          <CheckCircle2 size={18} aria-hidden="true" />
                        ) : (
                          <Circle size={18} aria-hidden="true" />
                        )}
                        <span>
                          <strong>{doc}</strong>:{' '}
                          <span className="file-status">{files[doc] || 'Missing'}</span>
                        </span>
                      </span>
                      <input
                        ref={(el) => {
                          fileRefs.current[doc] = el;
                        }}
                        className="no-print"
                        type="file"
                        accept=".pdf,.jpg,.png"
                        onChange={(e) => {
                          const f = e.target.files[0];
                          if (!f) return;
                          if (!/\.(pdf|jpe?g|png)$/i.test(f.name) || f.size > 5e6) {
                            return setMsg('Choose a PDF, JPG or PNG under 5 MB.');
                          }
                          setMsg('');
                          setWarnMissing(false);
                          setFiles({ ...files, [doc]: f.name });
                        }}
                      />
                    </label>
                  );
                })}
              </div>

              {msg && (
                <p className="error-text" role="alert">
                  {msg}
                </p>
              )}

              <label className="check">
                <input
                  type="checkbox"
                  checked={ok}
                  onChange={(e) => setOk(e.target.checked)}
                />
                <span>{r.confirmLabel}</span>
              </label>

              {!valid && <p className="note">{r.validationNote}</p>}

              {warnMissing && (
                <div className="missing-doc-warning" role="alert">
                  <div className="warning-head">
                    <AlertTriangle size={20} aria-hidden="true" />
                    <strong>{r.missingWarningTitle}</strong>
                  </div>
                  <p>{r.missingWarningBody}</p>
                  <div className="warning-actions">
                    <button
                      type="button"
                      className="btn outline"
                      onClick={() => setWarnMissing(false)}
                    >
                      {r.cancel}
                    </button>
                    <button
                      type="button"
                      className="btn primary"
                      onClick={triggerDownload}
                    >
                      {r.downloadAnyway}
                    </button>
                  </div>
                </div>
              )}

              <div className="review-actions no-print">
                {missingCount > 0 && (
                  <button
                    type="button"
                    className="btn outline btn-full"
                    onClick={focusFirstMissingDoc}
                  >
                    {r.addMissingDoc}
                  </button>
                )}
                <button
                  type="button"
                  className="btn primary btn-full"
                  disabled={!valid || !ok}
                  onClick={handleApproveDownload}
                >
                  {r.approveDownload}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
