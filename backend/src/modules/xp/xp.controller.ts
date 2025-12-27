import { Response } from 'express';
import { XPService } from './xp.service';
import { AuthRequest } from '../../middlewares/requireSession';
import { XPRecordRequest } from './xp.types';

export class XPController {
  private xpService: XPService;

  constructor() {
    this.xpService = new XPService();
  }

  async recordXP(req: any, res: Response): Promise<void> {
    // STEP 7C — XP BACKEND ONLY
    // Internal endpoint to append XP events
    // NOT exposed to public UI
    // Caller is trusted (no auth required)
    try {
      const data: XPRecordRequest = req.body;
      const result = await this.xpService.recordXP(data);
      res.json(result);
    } catch (error: any) {
      console.error('XP record error:', error);
      res.status(500).json({ error: 'Failed to record XP' });
    }
  }

  async getSummary(req: AuthRequest, res: Response): Promise<void> {
    // STEP 7C — XP BACKEND ONLY
    // Provide XP & Tier info for UI (requires session)
    try {
      const userId = req.user!.userId;
      const summary = await this.xpService.getXPSummary(userId);
      res.json(summary);
    } catch (error: any) {
      console.error('XP summary error:', error);
      res.status(500).json({ error: 'Failed to get XP summary' });
    }
  }

  async getTiers(_req: any, res: Response): Promise<void> {
    // STEP 7C — XP BACKEND ONLY
    // Read-only tier definition for UI
    // Requires session for consistency
    try {
      const tiers = await this.xpService.getAllTiers();
      res.json(tiers);
    } catch (error: any) {
      console.error('XP tiers error:', error);
      res.status(500).json({ error: 'Failed to get tiers' });
    }
  }
}
