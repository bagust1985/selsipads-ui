// STEP 7A — AUTH + PROFILE ONLY

export interface ProfileResponse {
  userId: string;
  username: string | null;
  wallet: {
    address: string;
    type: string;
  };
  sessionState: 'authenticated';
  stats: {
    totalXP: number;
    presalesJoined: number;
    referrals: number;
  };
}
