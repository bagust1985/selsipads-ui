import { Router } from 'express';
import { ReferralController } from './referral.controller';
import { requireSession } from '../../middlewares/requireSession';

const router = Router();
const referralController = new ReferralController();

// STEP 7B — REFERRAL ONLY
// GET /api/referral/summary - Get referral summary (requires session)
router.get('/summary', requireSession, (req, res) => referralController.getSummary(req, res));

// GET /api/referral/list - Get referral list (requires session)
router.get('/list', requireSession, (req, res) => referralController.getReferralList(req, res));

export default router;
