import { Router } from 'express';
import { listSchemes, getScheme, checkEligibility } from '../controllers/schemeController.js';
import { ask } from '../controllers/assistantController.js';
import drafts from './drafts.js';

const router = Router();

router.get('/health', (req, res) => res.json({ ok: true }));
router.get('/schemes', listSchemes);
router.get('/schemes/:id', getScheme);
router.post('/eligibility', checkEligibility);
router.post('/assistant', ask);
router.use('/drafts', drafts);

export default router;
