import { Router } from 'express';
import { socialController } from './social.controller';
import { requireSession } from '../../middlewares/requireSession';

// SOCIAL-FI LITE
const router = Router();

// ==========================================
// ALPHA FEED (PUBLIC - guest can read)
// ==========================================
router.get('/feed', (req, res) => socialController.getAlphaFeed(req, res));
router.get('/tag/:symbol', (req, res) => socialController.getAlphaByTag(req, res));

// ==========================================
// ALPHA POSTS (AUTH REQUIRED)
// ==========================================
router.post('/', requireSession, (req, res) => socialController.createAlphaPost(req, res));

// ==========================================
// REACTIONS (AUTH REQUIRED)
// ==========================================
router.post('/:postId/react', requireSession, (req, res) => socialController.reactToPost(req, res));
router.delete('/:postId/react', requireSession, (req, res) => socialController.unreactToPost(req, res));

// ==========================================
// COMMENTS
// ==========================================
router.get('/:postId/comments', (req, res) => socialController.getComments(req, res));
router.post('/:postId/comments', requireSession, (req, res) => socialController.createComment(req, res));

// ==========================================
// VIEW COUNT (PUBLIC - no auth)
// ==========================================
router.post('/:postId/view', (req, res) => socialController.incrementView(req, res));

export default router;
