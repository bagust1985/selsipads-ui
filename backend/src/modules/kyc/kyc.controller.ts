import { Response } from 'express';
import { KYCService } from './kyc.service';
import { AuthRequest } from '../../middlewares/requireSession';
import { UpdateKYCRequest } from './kyc.types';

// KYC ENDPOINTS V0 - Controller
const kycService = new KYCService();

export class KYCController {
    // ==========================================
    // GET MY KYC (AUTO-CREATE IF MISSING)
    // ==========================================

    async getMyKYC(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const kyc = await kycService.getOrCreateKYC(req.user.userId);
            res.json(kyc);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // UPDATE MY KYC
    // ==========================================

    async updateMyKYC(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const data = req.body as UpdateKYCRequest;

            await kycService.updateKYC(req.user.userId, data);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'KYC already under review') {
                return res.status(400).json({ error: 'KYC already under review' });
            }
            if (error.message === 'KYC already approved') {
                return res.status(400).json({ error: 'KYC already approved' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // SUBMIT MY KYC
    // ==========================================

    async submitMyKYC(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            await kycService.submitKYC(req.user.userId);
            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'KYC already under review') {
                return res.status(400).json({ error: 'KYC already under review' });
            }
            if (error.message === 'KYC already approved') {
                return res.status(400).json({ error: 'KYC already approved' });
            }
            if (error.message === 'Missing required fields') {
                return res.status(400).json({ error: 'Missing required fields' });
            }
            res.status(400).json({ error: error.message });
        }
    }
}

export const kycController = new KYCController();
