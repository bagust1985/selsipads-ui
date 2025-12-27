// STEP 7B — REFERRAL ONLY

export interface ReferralSummaryResponse {
  referralCode: string;
  referralLink: string;
  stats: {
    total: number;
    qualified: number;
    pending: number;
  };
}

export interface ReferralItem {
  username: string | null;
  wallet: string;
  status: 'pending' | 'qualified' | 'invalid';
  relatedPresale: string | null;
}

export type ReferralStatus = 'pending' | 'qualified' | 'invalid';
