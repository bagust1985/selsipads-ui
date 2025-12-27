import { prisma } from '../../libs/prisma';
import { ProfileResponse } from './profile.types';
import { AuthRequest } from '../../middlewares/requireSession';

export class ProfileService {
  async getProfile(userId: string): Promise<ProfileResponse> {
    // STEP 7A — AUTH + PROFILE ONLY
    // Get user with wallet
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { wallet: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // STEP 7A — AUTH + PROFILE ONLY
    // Stats rules:
    // - totalXP = SUM(xp_records.points)
    // - presalesJoined = COUNT(presale_participants)
    // - referrals = COUNT(referrals where referrer_user_id)

    const [totalXP, presalesJoined, referrals] = await Promise.all([
      prisma.xPRecord.aggregate({
        where: { userId },
        _sum: { points: true },
      }),
      prisma.presaleParticipant.count({
        where: { userId },
      }),
      prisma.referral.count({
        where: { referrerId: userId },
      }),
    ]);

    return {
      userId: user.id,
      username: user.username,
      wallet: {
        address: user.wallet?.address || user.walletAddress,
        type: user.wallet?.type || 'EVM',
      },
      sessionState: 'authenticated',
      stats: {
        totalXP: totalXP._sum.points || 0,
        presalesJoined,
        referrals,
      },
    };
  }
}
