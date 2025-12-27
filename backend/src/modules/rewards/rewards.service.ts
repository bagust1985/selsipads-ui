import { prisma } from '../../libs/prisma';
import { RewardsPreviewResponse } from './rewards.types';

export class RewardsService {
  async getRewardsPreview(userId: string): Promise<RewardsPreviewResponse> {
    // STEP 7D — REWARD PREVIEW ONLY
    // Aggregation from existing tables (read-only)
    // NO reward calculation engine
    // NO claim logic

    // Get user eligibility
    const [referralCount, xpAgg, presaleCount] = await Promise.all([
      prisma.referral.count({
        where: { referrerId: userId },
      }),
      prisma.xPRecord.aggregate({
        where: { userId },
        _sum: { points: true },
      }),
      prisma.presaleParticipant.count({
        where: { userId },
      }),
    ]);

    const totalXP = xpAgg._sum.points || 0;

    // STEP 7D — REWARD PREVIEW ONLY
    // Eligibility Rules (SIMPLE & SAFE):
    // - eligible if: at least 1 referral OR totalXP > 0 OR joined at least 1 presale
    // - otherwise ineligible
    const eligibility: 'eligible' | 'ineligible' =
      referralCount > 0 || totalXP > 0 || presaleCount > 0
        ? 'eligible'
        : 'ineligible';

    // Get reward overview from rewards table
    const [total, claimable, claimed, pending] = await Promise.all([
      prisma.reward.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
      prisma.reward.aggregate({
        where: { userId, status: 'claimable' },
        _sum: { amount: true },
      }),
      prisma.reward.aggregate({
        where: { userId, status: 'claimed' },
        _sum: { amount: true },
      }),
      prisma.reward.aggregate({
        where: { userId, status: 'pending' },
        _sum: { amount: true },
      }),
    ]);

    // STEP 7D — REWARD PREVIEW ONLY
    // Reward breakdown (aggregated by source)
    // Read-only aggregation from rewards table
    const rewardsBySource = await prisma.reward.groupBy({
      by: ['source'],
      where: { userId },
      _sum: { amount: true },
    });

    const breakdown = rewardsBySource.map((group: any) => ({
      source: group.source as 'Referral' | 'Presale' | 'Tier' | 'Airdrop',
      amount: group._sum.amount || 0,
    }));

    // STEP 7D — REWARD PREVIEW ONLY
    // Reward history (read-only from rewards table)
    const rewards = await prisma.reward.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    const history = rewards.map((reward: any) => ({
      project: reward.source,
      amount: reward.amount,
      status: reward.status as 'pending' | 'claimed',
    }));

    return {
      eligibility,
      overview: {
        total: total._sum.amount || 0,
        claimable: claimable._sum.amount || 0,
        claimed: claimed._sum.amount || 0,
        pending: pending._sum.amount || 0,
      },
      breakdown,
      history,
    };
  }
}
