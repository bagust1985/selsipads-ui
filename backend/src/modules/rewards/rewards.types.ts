// STEP 7D — REWARD PREVIEW ONLY

export interface RewardsPreviewResponse {
  eligibility: 'eligible' | 'ineligible';
  overview: {
    total: number;
    claimable: number;
    claimed: number;
    pending: number;
  };
  breakdown: BreakdownItem[];
  history: HistoryItem[];
}

export interface BreakdownItem {
  source: 'Referral' | 'Presale' | 'Tier' | 'Airdrop';
  amount: number;
}

export interface HistoryItem {
  project: string;
  amount: number;
  status: 'pending' | 'claimed';
}
