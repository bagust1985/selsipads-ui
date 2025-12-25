/**
 * LIQUIDITY LOCK MODULE STATE
 * For locking liquidity tokens
 * 
 * State Flow:
 * idle → draft → configuring → validating → ready → published → 
 * active → ended → archived
 */

export type LiquidityLockLifecycleState =
    | 'idle'
    | 'draft'
    | 'configuring'
    | 'validating'
    | 'ready'
    | 'published'
    | 'active'
    | 'ended'
    | 'archived';

export interface LiquidityLockConfig {
    tokenAddress: string;
    tokenSymbol: string;
    lpTokenAddress: string;
    lpTokenSymbol: string;
    amount: string;
    lockDuration: number; // in days
    unlockTime: Date;
    owner: string;
    chain: 'ethereum' | 'bsc' | 'polygon' | 'solana';
}

export interface LiquidityLockState {
    id: string;
    state: LiquidityLockLifecycleState;
    config: LiquidityLockConfig;
    isUnlockable: boolean;
    createdAt: Date;
    updatedAt: Date;
    unlockedAt?: Date;
    unlockTxHash?: string;
}

export const INITIAL_LIQUIDITY_LOCK_STATE: Partial<LiquidityLockState> = {
    state: 'idle',
    isUnlockable: false,
};

/**
 * Determine if liquidity can be unlocked
 */
export function canUnlockLiquidity(state: LiquidityLockLifecycleState, unlockTime: Date): boolean {
    if (state !== 'active') return false;
    return new Date() >= unlockTime;
}

/**
 * Determine if lock is active
 */
export function isLiquidityLockActive(state: LiquidityLockLifecycleState): boolean {
    return state === 'active';
}

/**
 * Calculate remaining lock time in days
 */
export function getRemainingLockTime(unlockTime: Date, currentTime: Date = new Date()): number {
    const remaining = unlockTime.getTime() - currentTime.getTime();
    if (remaining <= 0) return 0;
    return Math.ceil(remaining / (24 * 60 * 60 * 1000));
}
