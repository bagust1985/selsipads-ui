import { Router } from 'express';
import { AuthController } from './auth.controller';

const router = Router();
const authController = new AuthController();

// STEP 7A — AUTH + PROFILE ONLY
// POST /api/auth/wallet - Authenticate wallet (trusted) - DEPRECATED
router.post('/wallet', (req, res) => authController.authenticate(req, res));

// POST /api/auth/logout - Logout
router.post('/logout', (req, res) => authController.logout(req, res));

// STEP 7E — SIGNATURE VERIFICATION ONLY
// GET /api/auth/nonce/:walletAddress - Generate one-time nonce for wallet
router.get('/nonce/:walletAddress', (req, res) => authController.getNonce(req, res));

// STEP 7E — SIGNATURE VERIFICATION ONLY
// POST /api/auth/verify - Verify signature and create session
router.post('/verify', (req, res) => authController.verify(req, res));

export default router;
