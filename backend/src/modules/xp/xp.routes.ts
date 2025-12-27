import { Router } from 'express';
import { XPController } from './xp.controller';
import { requireSession } from '../../middlewares/requireSession';

const router = Router();
const xpController = new XPController();

// STEP 7C — XP BACKEND ONLY
// POST /api/xp/record - Internal endpoint to append XP events (no auth required)
router.post('/record', (req, res) => xpController.recordXP(req, res));

// GET /api/xp/summary - Get XP & Tier info for UI (requires session)
router.get('/summary', requireSession, (req, res) => xpController.getSummary(req, res));

// GET /api/xp/tiers - Get tier definition (requires session)
router.get('/tiers', requireSession, (req, res) => xpController.getTiers(req, res));

export default router;
