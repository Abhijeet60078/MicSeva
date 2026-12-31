import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SchemeCard } from '../components/SchemeCard.jsx';
import { schemes } from '../data/schemes.js';
import { getStrings } from '../i18n/index.js';
import { AppHeader } from '../components/AppHeader.jsx';

export function Schemes({ saved, toggle, lang = 'en-IN' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';
  const [q, setQ] = useState('');
  const [c, setC] = useState(initialCat);
  const s = getStrings(lang).schemes;

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat) setC(paramCat);
  }, [searchParams]);

  const list = schemes.filter(
    (item) =>
      (c === 'All' || item.cat === c) &&
      (item.name + item.hi).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="schemes-page">
      <AppHeader title={s.title} subtitle={c === 'All' ? undefined : c} backTo="/" />

      <div className="page-body">
        <div className="filter-bar">
          <input
            placeholder={s.searchPlaceholder}
            aria-label={s.searchPlaceholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            value={c}
            onChange={(e) => {
              setC(e.target.value);
              setSearchParams(e.target.value === 'All' ? {} : { cat: e.target.value });
            }}
            aria-label="Category"
          >
            {['All', 'Farming', 'Pension', 'Health', 'Education', 'Certificates'].map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>

        {list.length ? (
          <div className="schemes-grid">
            {list.map((item) => (
              <SchemeCard
                key={item.id}
                s={item}
                saved={saved.includes(item.id)}
                toggle={toggle}
              />
            ))}
          </div>
        ) : (
          <div className="ms-card schemes-empty">
            <p className="note">{s.emptyCategory}</p>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setC('All');
                setQ('');
                setSearchParams({});
              }}
            >
              {s.viewAll}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
