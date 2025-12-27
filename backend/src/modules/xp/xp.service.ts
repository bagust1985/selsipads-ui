import { prisma } from '../../libs/prisma';
import { XPRecordRequest, XPRecordResponse, XPSummaryResponse, Tier, TierName } from './xp.types';

export class XPService {
  async recordXP(data: XPRecordRequest): Promise<XPRecordResponse> {
    // STEP 7C — XP BACKEND ONLY
    // Append-only insert into xp_records
    // XP records are immutable
    // Caller is trusted (internal use) - no validation of business rules

    await prisma.xPRecord.create({
      data: {
        userId: data.userId,
        source: data.source,
        points: data.points,
      },
    });

    return { success: true };
  }

  async getXPSummary(userId: string): Promise<XPSummaryResponse> {
    // STEP 7C — XP BACKEND ONLY
    // totalXP = SUM(xp_records.points)
    // tier is determined by tier table (min_xp)
    // progress is derived (read-only math)
    // If no XP records, return 0 XP and Bronze

    // Get total XP
    const xpAgg = await prisma.xPRecord.aggregate({
      where: { userId },
      _sum: { points: true },
    });

    const totalXP = xpAgg._sum.points || 0;

    // Get current tier and next tier
    const tiers = await prisma.tier.findMany({
      orderBy: { minXP: 'asc' },
    });

    // Find current tier (highest tier where user has enough XP)
    let currentTier = tiers[0];
    let nextTier = null;

    for (let i = 0; i < tiers.length; i++) {
      if (totalXP >= tiers[i].minXP) {
        currentTier = tiers[i];
        nextTier = tiers[i + 1] || null;
      }
    }

    // STEP 7C — XP BACKEND ONLY
    // Calculate progress to next tier
    let currentProgress = 0;
    let nextTierAt = 0;

    if (nextTier) {
      // Progress within current tier range
      const tierMinXP = currentTier.minXP;
      const tierRange = nextTier.minXP - tierMinXP;
      const xpInTier = totalXP - tierMinXP;

      currentProgress = Math.min(100, Math.max(0, (xpInTier / tierRange) * 100));
      nextTierAt = nextTier.minXP;
    } else {
      // At max tier
      currentProgress = 100;
      nextTierAt = totalXP;
    }

    return {
      totalXP,
      tier: currentTier.name as TierName,
      progress: {
        current: Math.round(currentProgress),
        nextTierAt,
      },
    };
  }

  async getAllTiers(): Promise<Tier[]> {
    // STEP 7C — XP BACKEND ONLY
    // Read-only tier definition
    // No dynamic changes

    const tiers = await prisma.tier.findMany({
      orderBy: { minXP: 'asc' },
    });

    return tiers.map((tier) => ({
      id: tier.id,
      name: tier.name as TierName,
      minXP: tier.minXP,
    }));
  }
}
