import { Router } from 'express';
import { presaleController } from './presale.controller';
import { requireSession } from '../../middlewares/requireSession';
import { requireAdmin } from '../../middlewares/requireAdmin';

// PRESALE V0 - Routes
const router = Router();

// ==========================================
// CREATOR ENDPOINTS (AUTH REQUIRED)
// ==========================================

// Create presale draft
router.post('/', requireSession, (req, res) =>
    presaleController.createPresaleDraft(req, res)
);

// Update presale draft
router.put('/:id', requireSession, (req, res) =>
    presaleController.updatePresaleDraft(req, res)
);

// Submit for review
router.post('/:id/submit', requireSession, (req, res) =>
    presaleController.submitForReview(req, res)
);

// ==========================================
// FILE UPLOAD ENDPOINT (AUTH REQUIRED)
// ==========================================

// Upload KYC document (kept for backward compatibility)
import { uploadSingle } from '../../middlewares/upload.middleware';

router.post('/kyc/upload', requireSession, uploadSingle, (req, res) =>
    presaleController.uploadKYCDocument(req, res)
);

// ==========================================
// PUBLIC ENDPOINTS
// ==========================================

// Browse presales
router.get('/', (req, res) => presaleController.browsePresales(req, res));

// Get presale detail
router.get('/:id', (req, res) => presaleController.getPresaleDetail(req, res));

// ==========================================
// ADMIN ENDPOINTS (ADMIN REQUIRED)
// ==========================================

// Review presale (approve/reject)
router.post('/admin/:id/review', requireSession, requireAdmin, (req, res) =>
    presaleController.reviewPresale(req, res)
);

export default router;
