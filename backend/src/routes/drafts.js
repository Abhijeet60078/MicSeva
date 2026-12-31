import { Router } from 'express';
import { listDrafts, getDraft, saveDraft, deleteDraft } from '../controllers/draftController.js';
import { requireDevice } from '../middleware/device.js';

const router = Router();

router.use(requireDevice);
router.get('/', listDrafts);
router.route('/:schemeId').get(getDraft).put(saveDraft).delete(deleteDraft);

export default router;
