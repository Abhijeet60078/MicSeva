import { createHash } from 'node:crypto';
import { HttpError } from '../utils/http.js';

// The app has no login, so each browser sends a random id (crypto.randomUUID()).
// Anyone holding that id can read its drafts: add real login before production use.
export function requireDevice(req, res, next) {
  const id = req.get('x-device-id');
  if (!id || !/^[A-Za-z0-9-]{32,64}$/.test(id)) {
    return next(new HttpError(401, 'Send a valid X-Device-Id header'));
  }
  req.owner = createHash('sha256').update(id).digest('hex');
  res.set('Cache-Control', 'no-store');
  next();
}
