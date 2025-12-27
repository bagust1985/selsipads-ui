import { Response } from 'express';
import { ProfileService } from './profile.service';
import { AuthRequest } from '../../middlewares/requireSession';

export class ProfileController {
  private profileService: ProfileService;

  constructor() {
    this.profileService = new ProfileService();
  }

  async getMe(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.userId;
      const profile = await this.profileService.getProfile(userId);
      res.json(profile);
    } catch (error: any) {
      console.error('Profile error:', error);
      res.status(404).json({ error: 'Profile not found' });
    }
  }
}
