import { Response } from 'express';
import { RewardsService } from './rewards.service';
import { AuthRequest } from '../../middlewares/requireSession';

export class RewardsController {
  private rewardsService: RewardsService;

  constructor() {
    this.rewardsService = new RewardsService();
  }

  async getPreview(req: AuthRequest, res: Response): Promise<void> {
    // STEP 7D — REWARD PREVIEW ONLY
    // Provide reward preview data for UI display only
    // NO claim logic
    // NO token transfer
    try {
      const userId = req.user!.userId;
      const preview = await this.rewardsService.getRewardsPreview(userId);
      res.json(preview);
    } catch (error: any) {
      console.error('Rewards preview error:', error);
      res.status(500).json({ error: 'Failed to get rewards preview' });
    }
  }
}
