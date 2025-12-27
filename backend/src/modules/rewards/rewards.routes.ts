import { Router } from 'express';
import { RewardsController } from './rewards.controller';
import { requireSession } from '../../middlewares/requireSession';

const router = Router();
const rewardsController = new RewardsController();

// STEP 7D — REWARD PREVIEW ONLY
// GET /api/rewards/preview - Get reward preview for UI (requires session)
router.get('/preview', requireSession, (req, res) => rewardsController.getPreview(req, res));

export default router;
