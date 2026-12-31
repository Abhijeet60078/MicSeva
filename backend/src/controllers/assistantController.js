import { Scheme } from '../models/Scheme.js';
import { matchCategories } from '../utils/matchSchemes.js';
import { asyncHandler, HttpError } from '../utils/http.js';

// POST /api/assistant  { text, lang }
export const ask = asyncHandler(async (req, res) => {
  const { text, lang } = req.body ?? {};
  if (typeof text !== 'string' || !text.trim() || text.length > 500) {
    throw new HttpError(400, 'text must be 1 to 500 characters');
  }
  const hi = lang === 'hi-IN';
  const cats = matchCategories(text);
  const found = cats.length
    ? await Scheme.find({ cat: { $in: cats } }).select('-_id').lean()
    : [];
  const reply = found.length
    ? (hi ? 'ये योजनाएँ मिलीं: ' : 'I found: ') + found.map((s) => (hi ? s.hi : s.name)).join(', ')
    : hi
      ? 'किसान, पेंशन या स्वास्थ्य के बारे में पूछें।'
      : 'Ask about farming, pension or health.';
  res.json({ reply, ids: found.map((s) => s.id), schemes: found });
});
