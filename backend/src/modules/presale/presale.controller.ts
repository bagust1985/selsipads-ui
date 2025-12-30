import { Request, Response } from 'express';
import { PresaleService } from './presale.service';
import { AuthRequest } from '../../middlewares/requireSession';
import {
    CreatePresaleRequest,
    UpdatePresaleRequest,
    ReviewPresaleRequest,
    BrowsePresalesQuery,
} from './presale.types';

// PRESALE V0 - Controller
const presaleService = new PresaleService();

export class PresaleController {
    // ==========================================
    // CREATOR ENDPOINTS
    // ==========================================

    async createPresaleDraft(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const data = req.body as CreatePresaleRequest;

            if (!data.chain || !data.tokenAddress) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const result = await presaleService.createPresaleDraft(
                req.user.userId,
                data
            );

            res.json({ success: true, ...result });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async updatePresaleDraft(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { id } = req.params;
            const data = req.body as UpdatePresaleRequest;

            await presaleService.updatePresaleDraft(req.user.userId, id, data);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            if (error.message === 'Forbidden') {
                return res.status(403).json({ error: 'Forbidden' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    async submitForReview(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { id } = req.params;

            await presaleService.submitForReview(req.user.userId, id);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            if (error.message === 'Forbidden') {
                return res.status(403).json({ error: 'Forbidden' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // PUBLIC ENDPOINTS
    // ==========================================

    async browsePresales(req: Request, res: Response) {
        try {
            const query: BrowsePresalesQuery = {
                status: req.query.status as string,
                limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
                offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
            };

            const presales = await presaleService.browsePresales(query);

            res.json(presales);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getPresaleDetail(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const presale = await presaleService.getPresaleDetail(id);

            res.json(presale);
        } catch (error: any) {
            if (error.message === 'Not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // ADMIN ENDPOINTS
    // ==========================================

    async reviewPresale(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { id } = req.params;
            const data = req.body as ReviewPresaleRequest;

            if (!data.action || !['approve', 'reject'].includes(data.action)) {
                return res.status(400).json({ error: 'Invalid action' });
            }

            await presaleService.reviewPresale(req.user.userId, id, data);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // FILE UPLOAD ENDPOINT
    // ==========================================

    async uploadKYCDocument(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            if (!req.file) {
                return res.status(400).json({ error: 'No file uploaded' });
            }

            // Return file URL (relative path)
            const fileUrl = `/uploads/kyc/${req.file.filename}`;

            res.json({ fileUrl });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}

export const presaleController = new PresaleController();
