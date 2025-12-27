// STEP 7C — XP BACKEND ONLY

export interface XPRecordRequest {
  userId: string;
  source: 'presale' | 'referral' | 'bonus';
  points: number;
}

export interface XPRecordResponse {
  success: boolean;
}

export interface XPSummaryResponse {
  totalXP: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  progress: {
    current: number;
    nextTierAt: number;
  };
}

export type XPSource = 'presale' | 'referral' | 'bonus';
export type TierName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface Tier {
  id: string;
  name: TierName;
  minXP: number;
}
