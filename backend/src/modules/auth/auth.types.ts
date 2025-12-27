// STEP 7A — AUTH + PROFILE ONLY
// STEP 7E — SIGNATURE VERIFICATION ONLY

export interface LoginRequest {
  walletAddress: string;
  walletType: 'evm' | 'solana';
  username?: string;
}

export interface AuthResponse {
  sessionState: 'authenticated';
  userId: string;
  walletAddress: string;
  username?: string;
}

export interface LogoutResponse {
  sessionState: 'guest';
}

// STEP 7E — SIGNATURE VERIFICATION ONLY
export interface NonceResponse {
  nonce: string;
  expiresAt: string;
}

export interface VerifyRequest {
  walletAddress: string;
  walletType: 'evm' | 'solana';
  signature: string;
}

export interface VerifyResponse {
  sessionState: 'authenticated';
  token: string;
  user: {
    id: string;
    walletAddress: string;
    username?: string;
  };
}
