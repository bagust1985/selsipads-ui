import { Router } from 'express';
import { adminController } from './admin.controller';
import { requireSession } from '../../middlewares/requireSession';
import { requireAdmin } from '../../middlewares/requireAdmin';

// ADMIN API V0 - Routes
// All routes require admin role
const router = Router();

// Apply admin protection to all routes
router.use(requireSession);
router.use(requireAdmin);

// ==========================================
// DASHBOARD
// ==========================================
router.get('/overview', (req, res) => adminController.getDashboardOverview(req, res));

// ==========================================
// KYC MANAGEMENT
// ==========================================
router.get('/kyc', (req, res) => adminController.listKYC(req, res));
router.get('/kyc/:kycId', (req, res) => adminController.getKYCDetail(req, res));
router.post('/kyc/:kycId/review', (req, res) => adminController.reviewKYC(req, res));

// ==========================================
// PRESALE REVIEW
// ==========================================
router.get('/presales', (req, res) => adminController.listPresales(req, res));
router.get('/presales/:id', (req, res) => adminController.getPresaleDetail(req, res));
router.post('/presales/:id/review', (req, res) => adminController.reviewPresale(req, res));
router.post('/presales/:id/pause', (req, res) => adminController.pausePresale(req, res));

// ==========================================
// DOCUMENT REVIEW
// ==========================================
router.get('/presales/:id/documents', (req, res) => adminController.listDocuments(req, res));
router.post('/documents/:documentId/review', (req, res) => adminController.reviewDocument(req, res));

// ==========================================
// USER INSPECTION
// ==========================================
router.get('/users/:userId', (req, res) => adminController.inspectUser(req, res));

// ==========================================
// SOCIAL MODERATION
// ==========================================
router.get('/alpha/posts', (req, res) => adminController.listAlphaPosts(req, res));
router.post('/alpha/:postId/hide', (req, res) => adminController.hideAlphaPost(req, res));

// ==========================================
// EMERGENCY CONTROLS
// ==========================================
router.post('/emergency/lock', (req, res) => adminController.setEmergencyLock(req, res));
router.get('/emergency/lock', (req, res) => adminController.getEmergencyLockStatus(req, res));

export default router;
