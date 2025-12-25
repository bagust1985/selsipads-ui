/**
 * VESTING MODULE STATE
 * For token vesting schedules
 * 
 * State Flow:
 * idle → draft → configuring → validating → ready → published → 
 * active → paused → ended → archived
 */

export type VestingLifecycleState =
    | 'idle'
    | 'draft'
    | 'configuring'
    | 'validating'
    | 'ready'
    | 'published'
    | 'active'
    | 'paused'
    | 'ended'
    | 'archived';

export interface VestingSchedule {
    id: string;
    beneficiary: string;
    tokenAddress: string;
    tokenSymbol: string;
    totalAmount: string;
    releasedAmount: string;
    startTime: Date;
    cliffDuration: number; // in days
    vestingDuration: number; // in days
    releaseInterval: number; // in days
    chain: 'ethereum' | 'bsc' | 'polygon' | 'solana';
}

export interface VestingRelease {
    timestamp: Date;
    amount: string;
    txHash: string;
}

export interface VestingState {
    id: string;
    state: VestingLifecycleState;
    schedule: VestingSchedule;
    releases: VestingRelease[];
    nextReleaseTime?: Date;
    nextReleaseAmount?: string;
    createdAt: Date;
    updatedAt: Date;
}

export const INITIAL_VESTING_STATE: Partial<VestingState> = {
    state: 'idle',
    releases: [],
};

/**
 * Determine if vesting can be claimed
 */
export function canClaimVesting(state: VestingLifecycleState, nextReleaseTime?: Date): boolean {
    if (state !== 'active') return false;
    if (!nextReleaseTime) return false;
    return new Date() >= nextReleaseTime;
}

/**
 * Determine if vesting is active
 */
export function isVestingActive(state: VestingLifecycleState): boolean {
    return state === 'active';
}

/**
 * Calculate vested amount (mock calculation for UI)
 */
export function calculateVestedAmount(
    totalAmount: string,
    startTime: Date,
    cliffDuration: number,
    vestingDuration: number,
    currentTime: Date = new Date()
): string {
    const total = parseFloat(totalAmount);
    const start = startTime.getTime();
    const cliff = start + cliffDuration * 24 * 60 * 60 * 1000;
    const end = start + vestingDuration * 24 * 60 * 60 * 1000;
    const now = currentTime.getTime();

    if (now < cliff) return '0';
    if (now >= end) return totalAmount;

    const vestedPercentage = (now - cliff) / (end - cliff);
    return (total * vestedPercentage).toFixed(6);
}
