import { Response } from 'express';
import { ReferralService } from './referral.service';
import { AuthRequest } from '../../middlewares/requireSession';

export class ReferralController {
  private referralService: ReferralService;

  constructor() {
    this.referralService = new ReferralService();
  }

  async getSummary(req: AuthRequest, res: Response): Promise<void> {
    try {
      const referrerId = req.user!.userId;
      const summary = await this.referralService.getSummary(referrerId);
      res.json(summary);
    } catch (error: any) {
      console.error('Referral summary error:', error);
      if (error.message === 'User not found') {
        res.status(404).json({ error: 'User not found' });
      } else {
        res.status(500).json({ error: 'Failed to get referral summary' });
      }
    }
  }

  async getReferralList(req: AuthRequest, res: Response): Promise<void> {
    try {
      const referrerId = req.user!.userId;
      const list = await this.referralService.getReferralList(referrerId);
      res.json(list);
    } catch (error: any) {
      console.error('Referral list error:', error);
      res.status(500).json({ error: 'Failed to get referral list' });
    }
  }
}
