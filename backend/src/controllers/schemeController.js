import { Scheme } from '../models/Scheme.js';
import { asyncHandler, HttpError } from '../utils/http.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/schemes?cat=Farming&q=kisan
export const listSchemes = asyncHandler(async (req, res) => {
  const { cat, q } = req.query;
  const filter = {};
  if (typeof cat === 'string' && cat && cat !== 'All') filter.cat = cat;
  if (typeof q === 'string' && q.trim()) {
    const re = new RegExp(escapeRegex(q.trim().slice(0, 100)), 'i');
    filter.$or = [{ name: re }, { hi: re }];
  }
  res.json(await Scheme.find(filter).select('-_id').lean());
});

// GET /api/schemes/:id
export const getScheme = asyncHandler(async (req, res) => {
  const scheme = await Scheme.findOne({ id: req.params.id }).select('-_id').lean();
  if (!scheme) throw new HttpError(404, 'Scheme not found');
  res.json(scheme);
});

// POST /api/eligibility  { age, job }
export const checkEligibility = asyncHandler(async (req, res) => {
  const age = Number(req.body?.age);
  const job = req.body?.job;
  if (req.body?.age === '' || req.body?.age == null || !Number.isFinite(age) || age < 0 || age > 120) {
    throw new HttpError(400, 'age must be a number from 0 to 120');
  }
  const all = await Scheme.find().select('-_id').lean();
  const matches = all.filter(
    (s) => age >= (s.min ?? 0) && (s.max == null || age <= s.max) && (!s.job || s.job === job)
  );
  res.json({
    matches,
    note: 'Checked on age and occupation only. Income and other rules still need checking.',
  });
});
