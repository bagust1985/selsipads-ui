import { prisma } from '../../libs/prisma';
import { ReferralSummaryResponse, ReferralItem } from './referral.types';

export class ReferralService {
  async getSummary(referrerId: string): Promise<ReferralSummaryResponse> {
    // STEP 7B — REFERRAL ONLY
    // Get referral code from user (derive from username or generate)
    const user = await prisma.user.findUnique({
      where: { id: referrerId },
      select: { username: true, walletAddress: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // STEP 7B — REFERRAL ONLY
    // Generate referral code from username or wallet
    const referralCode = this.generateReferralCode(user.username, user.walletAddress);
    const referralLink = `https://app.selsipads.io/r/${referralCode}`;

    // STEP 7B — REFERRAL ONLY
    // Stats are COUNTs from referrals table
    const [total, qualified, pending] = await Promise.all([
      prisma.referral.count({
        where: { referrerId },
      }),
      prisma.referral.count({
        where: { referrerId, status: 'qualified' },
      }),
      prisma.referral.count({
        where: { referrerId, status: 'pending' },
      }),
    ]);

    return {
      referralCode,
      referralLink,
      stats: {
        total,
        qualified,
        pending,
      },
    };
  }

  async getReferralList(referrerId: string): Promise<ReferralItem[]> {
    // STEP 7B — REFERRAL ONLY
    // List referrals where referrer_user_id = current user
    // Join with user and wallet tables for username & wallet
    // Ordering: newest first (created_at DESC)

    const referrals = await prisma.referral.findMany({
      where: { referrerId },
      include: {
        referred: {
          select: {
            username: true,
            walletAddress: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // STEP 7B — REFERRAL ONLY
    // Map to response shape
    // relatedPresale is OPTIONAL (nullable) - not stored in DB yet
    return referrals.map((referral) => ({
      username: referral.referred.username,
      wallet: this.formatWalletAddress(referral.referred.walletAddress),
      status: referral.status as 'pending' | 'qualified' | 'invalid',
      relatedPresale: null,
    }));
  }

  // STEP 7B — REFERRAL ONLY
  // Helper: Generate referral code from username or wallet
  private generateReferralCode(username: string | null, walletAddress: string): string {
    if (username) {
      // Use uppercase username (max 8 chars)
      return username.toUpperCase().substring(0, 8);
    }
    // Fallback: first 6 chars of wallet address
    return walletAddress.substring(2, 8).toUpperCase();
  }

  // STEP 7B — REFERRAL ONLY
  // Helper: Format wallet address for display
  private formatWalletAddress(address: string): string {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  }
}
