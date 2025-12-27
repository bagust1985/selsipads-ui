import { Router } from 'express';
import { ProfileController } from './profile.controller';
import { requireSession } from '../../middlewares/requireSession';
import { socialController } from '../social/social.controller';

const router = Router();
const profileController = new ProfileController();

// STEP 7A — AUTH + PROFILE ONLY
// GET /api/profile/me - Get current user profile (requires session)
router.get('/me', requireSession, (req, res) => profileController.getMe(req, res));

// SOCIAL-FI LITE
// GET /api/profile/:userId - Get user profile with social stats
router.get('/:userId', (req, res) => socialController.getUserProfile(req, res));

// GET /api/profile/:userId/alpha - Get user's alpha posts
router.get('/:userId/alpha', (req, res) => socialController.getUserAlphaPosts(req, res));

export default router;
