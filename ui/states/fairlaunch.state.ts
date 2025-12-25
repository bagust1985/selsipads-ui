/**
 * FAIRLAUNCH MODULE STATE
 * Based on summary.md - FAIRLAUNCH UI FLOW
 * 
 * State Flow:
 * idle → draft → configuring → validating → ready → published → 
 * live → ended → claimable → archived
 * 
 * RULES:
 * - Cannot skip states
 * - Cannot create new states
 * - 'claimable' is a sub-mode UI, not a state
 */

export type FairlaunchLifecycleState =
    | 'idle'
    | 'draft'
    | 'configuring'
    | 'validating'
    | 'ready'
    | 'published'
    | 'live'
    | 'ended'
    | 'archived';

export interface FairlaunchConfig {
    tokenName: string;
    tokenSymbol: string;
    tokenAddress: string;
    totalSupply: string;
    softCap: string;
    maxContribution: string;
    startTime: Date;
    endTime: Date;
    liquidityPercent: number;
    lockDuration: number; // in days
    chain: 'ethereum' | 'bsc' | 'polygon' | 'solana';
}

export interface FairlaunchProgress {
    raised: string;
    goal: string;
    percentage: number;
    contributorsCount: number;
}

export interface FairlaunchContribution {
    address: string;
    amount: string;
    timestamp: Date;
    txHash: string;
}

export interface FairlaunchState {
    id: string;
    state: FairlaunchLifecycleState;
    config: FairlaunchConfig;
    progress: FairlaunchProgress;
    contributions: FairlaunchContribution[];
    isClaimable: boolean; // UI sub-mode flag
    claimableAmount?: string;
    createdAt: Date;
    updatedAt: Date;
}

export const INITIAL_FAIRLAUNCH_STATE: Partial<FairlaunchState> = {
    state: 'idle',
    isClaimable: false,
};

/**
 * Determine if fairlaunch allows contributions
 */
export function canContributeToFairlaunch(state: FairlaunchLifecycleState): boolean {
    return state === 'live';
}

/**
 * Determine if fairlaunch can be claimed
 */
export function canClaimFairlaunch(state: FairlaunchLifecycleState, isClaimable: boolean): boolean {
    return state === 'ended' && isClaimable;
}

/**
 * Determine if fairlaunch is active
 */
export function isFairlaunchActive(state: FairlaunchLifecycleState): boolean {
    return state === 'live';
}

/**
 * Get next valid state in fairlaunch lifecycle
 */
export function getNextFairlaunchState(current: FairlaunchLifecycleState): FairlaunchLifecycleState | null {
    const stateFlow: FairlaunchLifecycleState[] = [
        'idle',
        'draft',
        'configuring',
        'validating',
        'ready',
        'published',
        'live',
        'ended',
        'archived',
    ];

    const currentIndex = stateFlow.indexOf(current);
    if (currentIndex === -1 || currentIndex === stateFlow.length - 1) {
        return null;
    }

    return stateFlow[currentIndex + 1];
}
