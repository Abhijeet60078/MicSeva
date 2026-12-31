import { Draft } from '../models/Draft.js';
import { Scheme } from '../models/Scheme.js';
import { asyncHandler, HttpError } from '../utils/http.js';

const HIDDEN = '-_id -owner';
const TEXT_FIELDS = { name: 100, mobile: 15, village: 100, district: 100 };

// Accept only known fields with the right types.
function pickDraft(body = {}) {
  const out = {};
  for (const [key, max] of Object.entries(TEXT_FIELDS)) {
    if (body[key] === undefined) continue;
    if (typeof body[key] !== 'string' || body[key].length > max) {
      throw new HttpError(400, `${key} must be text of at most ${max} characters`);
    }
    out[key] = body[key].trim();
  }
  if (out.mobile && !/^[6-9]\d{9}$/.test(out.mobile.replace(/\s/g, ''))) {
    throw new HttpError(400, 'mobile must be a valid 10-digit number');
  }
  if (body.documents !== undefined) {
    const d = body.documents;
    if (!Array.isArray(d) || d.length > 10 || d.some((x) => typeof x !== 'string' || x.length > 100)) {
      throw new HttpError(400, 'documents must be a list of up to 10 names');
    }
    out.documents = d;
  }
  if (body.downloaded !== undefined) {
    if (typeof body.downloaded !== 'boolean') throw new HttpError(400, 'downloaded must be true or false');
    out.downloaded = body.downloaded;
  }
  return out;
}

export const listDrafts = asyncHandler(async (req, res) => {
  res.json(await Draft.find({ owner: req.owner }).select(HIDDEN).sort('-updatedAt').lean());
});

export const getDraft = asyncHandler(async (req, res) => {
  const draft = await Draft.findOne({ owner: req.owner, schemeId: req.params.schemeId })
    .select(HIDDEN)
    .lean();
  if (!draft) throw new HttpError(404, 'Draft not found');
  res.json(draft);
});

// PUT creates the draft or updates it (one per device per scheme).
export const saveDraft = asyncHandler(async (req, res) => {
  const { schemeId } = req.params;
  const data = pickDraft(req.body);
  if (!(await Scheme.exists({ id: schemeId }))) throw new HttpError(404, 'Scheme not found');
  const draft = await Draft.findOneAndUpdate(
    { owner: req.owner, schemeId },
    { $set: data },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  )
    .select(HIDDEN)
    .lean();
  res.json(draft);
});

export const deleteDraft = asyncHandler(async (req, res) => {
  const result = await Draft.deleteOne({ owner: req.owner, schemeId: req.params.schemeId });
  if (!result.deletedCount) throw new HttpError(404, 'Draft not found');
  res.status(204).end();
});
