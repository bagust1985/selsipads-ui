import { Router } from 'express';
import { ProfileController } from './profile.controller';
import { requireSession } from '../../middlewares/requireSession';

const router = Router();
const profileController = new ProfileController();

// STEP 7A — AUTH + PROFILE ONLY
// GET /api/profile/me - Get current user profile (requires session)
router.get('/me', requireSession, (req, res) => profileController.getMe(req, res));

export default router;
