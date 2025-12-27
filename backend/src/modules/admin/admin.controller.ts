import { Request, Response } from 'express';
import { AdminService } from './admin.service';
import { AuthRequest } from '../../middlewares/requireSession';
import { ReviewRequest } from './admin.types';

// ADMIN API V0 - Controller
const adminService = new AdminService();

export class AdminController {
    // ==========================================
    // DASHBOARD
    // ==========================================

    async getDashboardOverview(req: AuthRequest, res: Response) {
        try {
            const overview = await adminService.getDashboardOverview();
            res.json(overview);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // KYC MANAGEMENT
    // ==========================================

    async listKYC(req: AuthRequest, res: Response) {
        try {
            const { status, limit, offset } = req.query;
            const kycs = await adminService.listKYC({
                status: status as any,
                limit: limit ? parseInt(limit as string) : undefined,
                offset: offset ? parseInt(offset as string) : undefined,
            });
            res.json(kycs);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getKYCDetail(req: AuthRequest, res: Response) {
        try {
            const { kycId } = req.params;
            const kyc = await adminService.getKYCDetail(kycId);
            res.json(kyc);
        } catch (error: any) {
            if (error.message === 'KYC not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(500).json({ error: error.message });
        }
    }

    async reviewKYC(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { kycId } = req.params;
            const review = req.body as ReviewRequest;

            if (!review.action || !['approve', 'reject', 'request_revision'].includes(review.action)) {
                return res.status(400).json({ error: 'Invalid action' });
            }

            await adminService.reviewKYC(req.user.userId, kycId, review);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'KYC not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // PRESALE REVIEW
    // ==========================================

    async listPresales(req: AuthRequest, res: Response) {
        try {
            const { status, limit, offset } = req.query;
            const presales = await adminService.listPresales({
                status: status as string,
                limit: limit ? parseInt(limit as string) : undefined,
                offset: offset ? parseInt(offset as string) : undefined,
            });
            res.json(presales);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getPresaleDetail(req: AuthRequest, res: Response) {
        try {
            const { id } = req.params;
            const presale = await adminService.getPresaleDetail(id);
            res.json(presale);
        } catch (error: any) {
            if (error.message === 'Presale not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(500).json({ error: error.message });
        }
    }

    async reviewPresale(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { id } = req.params;
            const review = req.body as ReviewRequest;

            if (!review.action || !['approve', 'reject'].includes(review.action)) {
                return res.status(400).json({ error: 'Invalid action' });
            }

            await adminService.reviewPresale(req.user.userId, id, review);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Presale not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    async pausePresale(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { id } = req.params;
            await adminService.pausePresale(req.user.userId, id);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Presale not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // DOCUMENT REVIEW
    // ==========================================

    async listDocuments(req: AuthRequest, res: Response) {
        try {
            const { id } = req.params;
            const documents = await adminService.listDocuments(id);
            res.json(documents);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async reviewDocument(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { documentId } = req.params;
            const review = req.body as ReviewRequest;

            if (!review.action || !['approve', 'reject', 'request_revision'].includes(review.action)) {
                return res.status(400).json({ error: 'Invalid action' });
            }

            await adminService.reviewDocument(req.user.userId, documentId, review);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Document not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // USER INSPECTION
    // ==========================================

    async inspectUser(req: AuthRequest, res: Response) {
        try {
            const { userId } = req.params;
            const user = await adminService.inspectUser(userId);
            res.json(user);
        } catch (error: any) {
            if (error.message === 'User not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // SOCIAL MODERATION
    // ==========================================

    async listAlphaPosts(req: AuthRequest, res: Response) {
        try {
            const { limit } = req.query;
            const posts = await adminService.listAlphaPosts(
                limit ? parseInt(limit as string) : undefined
            );
            res.json(posts);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async hideAlphaPost(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { postId } = req.params;
            await adminService.hideAlphaPost(req.user.userId, postId);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Post not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // EMERGENCY CONTROLS
    // ==========================================

    async setEmergencyLock(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { enabled } = req.body;
            await adminService.setEmergencyLock(req.user.userId, enabled);
            res.json({ success: true });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getEmergencyLockStatus(req: AuthRequest, res: Response) {
        try {
            const enabled = adminService.getEmergencyLockStatus();
            res.json({ enabled });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}

export const adminController = new AdminController();
