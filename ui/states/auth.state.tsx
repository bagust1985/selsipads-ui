'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// STEP 7E.5 — UI AUTH INTEGRATION ONLY

export interface AuthUser {
  id: string;
  username?: string;
  wallet: {
    address: string;
    type: string;
  };
  stats?: {
    totalXP: number;
    presalesJoined: number;
    referrals: number;
  };
}

export interface AuthState {
  status: 'guest' | 'authenticating' | 'authenticated';
  user: AuthUser | null;
}

interface AuthContextType {
  authState: AuthState;
  login: (walletAddress: string, walletType: 'evm' | 'solana', signature: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    status: 'guest',
    user: null,
  });

  // STEP 7E.5 — UI AUTH INTEGRATION ONLY
  // Check session on mount (via profile fetch)
  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    try {
      const response = await fetch('/api/profile/me', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setAuthState({
          status: 'authenticated',
          user: data,
        });
      }
    } catch (error) {
      console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Session check failed:', error);
    }
  }

  // STEP 7E.5 — UI AUTH INTEGRATION ONLY
  // Wallet connect → nonce → sign → verify → session
  async function login(
    walletAddress: string,
    walletType: 'evm' | 'solana',
    signature: string
  ): Promise<void> {
    try {
      setAuthState({ status: 'authenticating', user: null });

      // Call verify endpoint (nonce is validated server-side)
      const response = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          walletAddress,
          walletType,
          signature,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Verification failed');
      }

      // Fetch profile after successful auth
      await fetchProfile();
    } catch (error: any) {
      console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Login failed:', error);
      setAuthState({ status: 'guest', user: null });
      throw error;
    }
  }

  // STEP 7E.5 — UI AUTH INTEGRATION ONLY
  // Logout flow
  async function logout(): Promise<void> {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      setAuthState({ status: 'guest', user: null });
    } catch (error) {
      console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Logout failed:', error);
      // Clear local state even if API fails
      setAuthState({ status: 'guest', user: null });
    }
  }

  // STEP 7E.5 — UI AUTH INTEGRATION ONLY
  // Fetch real user profile from backend
  async function fetchProfile(): Promise<void> {
    try {
      const response = await fetch('/api/profile/me', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Profile fetch failed');
      }

      const user = await response.json();
      setAuthState({
        status: 'authenticated',
        user,
      });
    } catch (error) {
      console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Profile fetch failed:', error);
      throw error;
    }
  }

  const value: AuthContextType = {
    authState,
    login,
    logout,
    fetchProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// STEP 7E.5 — UI AUTH INTEGRATION ONLY
// Hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
