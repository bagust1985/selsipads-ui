import { Router } from 'express';
import { socialController } from './social.controller';
import { requireSession } from '../../middlewares/requireSession';

// SOCIAL-FI LITE
const router = Router();

// ==========================================
// FOLLOW SYSTEM (AUTH REQUIRED)
// ==========================================
router.post('/follow/:userId', requireSession, (req, res) => socialController.followUser(req, res));
router.delete('/follow/:userId', requireSession, (req, res) => socialController.unfollowUser(req, res));

export default router;
