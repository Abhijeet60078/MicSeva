import { en } from './en.js';
import { hi } from './hi.js';
import { regional } from './regional.js';

const bundles = {
  'en-IN': en,
  'hi-IN': hi,
  ...regional,
};

export function getStrings(lang) {
  const target = bundles[lang];
  if (!target || target === en) return en;
  const merged = {};
  for (const section of Object.keys(en)) {
    merged[section] = { ...en[section], ...(target[section] || {}) };
  }
  return merged;
}
