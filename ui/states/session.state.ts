/**
 * SESSION STATE LAYER
 * Controls user authentication and access level
 * Based on summary.md - GLOBAL UI LAYERS
 */

export type SessionState = 'guest' | 'wallet_connected' | 'authenticated' | 'restricted' | 'banned';

export interface SessionStateStore {
    state: SessionState;
    walletAddress?: string;
    walletType?: 'evm' | 'solana';
    connectedAt?: Date;
    restrictionReason?: string;
}

export const INITIAL_SESSION_STATE: SessionStateStore = {
    state: 'guest',
    walletAddress: undefined,
    walletType: undefined,
    connectedAt: undefined,
    restrictionReason: undefined,
};

/**
 * Session state determines if user can perform authenticated actions
 * Only 'authenticated' allows full interactions
 */
export function isSessionAuthenticated(state: SessionState): boolean {
    return state === 'authenticated';
}

/**
 * Check if session allows any interaction
 */
export function isSessionActive(state: SessionState): boolean {
    return state === 'wallet_connected' || state === 'authenticated';
}
