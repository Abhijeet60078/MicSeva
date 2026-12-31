import { getStrings } from '../i18n/index.js';

export function ProgressSteps({ step = 1, lang = 'en-IN' }) {
  const s = getStrings(lang).steps;
  const items = [
    { id: 1, label: s.ask },
    { id: 2, label: s.check },
    { id: 3, label: s.apply },
  ];

  return (
    <div className="progress-steps" role="list" aria-label="Application progress">
      {items.map((item) => {
        const doneOrActive = item.id <= step;
        return (
          <div
            key={item.id}
            role="listitem"
            className={`progress-step${doneOrActive ? ' is-active' : ''}`}
            aria-current={item.id === step ? 'step' : undefined}
          >
            <span className="progress-bar" aria-hidden="true" />
            <span className="progress-label">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
