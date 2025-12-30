import { Router } from 'express';
import { kycController } from './kyc.controller';
import { requireSession } from '../../middlewares/requireSession';

// KYC ENDPOINTS V0 - Routes
const router = Router();

// ==========================================
// CREATOR ENDPOINTS (AUTH REQUIRED)
// ==========================================

// Get my KYC (auto-create if missing)
router.get('/me', requireSession, (req, res) => kycController.getMyKYC(req, res));

// Update my KYC
router.put('/me', requireSession, (req, res) => kycController.updateMyKYC(req, res));

// Submit my KYC for review
router.post('/submit', requireSession, (req, res) => kycController.submitMyKYC(req, res));

export default router;
