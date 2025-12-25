/**
 * PRESALE MODULE STATE
 * Based on summary.md - PRESALE UI FLOW (FINAL)
 * 
 * State Flow:
 * idle → draft → configuring → validating → ready → published → 
 * upcoming → live → filled|ended → claimable → archived
 * 
 * RULES:
 * - Cannot skip states
 * - Cannot create new states
 * - 'claimable' is a sub-mode UI, not a state
 */

export type PresaleLifecycleState =
    | 'idle'
    | 'draft'
    | 'configuring'
    | 'validating'
    | 'ready'
    | 'published'
    | 'upcoming'
    | 'live'
    | 'filled'
    | 'ended'
    | 'archived';

export interface PresaleConfig {
    tokenName: string;
    tokenSymbol: string;
    tokenAddress: string;
    totalSupply: string;
    presaleRate: string;
    softCap: string;
    hardCap: string;
    minContribution: string;
    maxContribution: string;
    startTime: Date;
    endTime: Date;
    liquidityPercent: number;
    lockDuration: number; // in days
    chain: 'ethereum' | 'bsc' | 'polygon' | 'solana';
}

export interface PresaleProgress {
    raised: string;
    goal: string;
    percentage: number;
    contributorsCount: number;
}

export interface PresaleContribution {
    address: string;
    amount: string;
    timestamp: Date;
    txHash: string;
}

export interface PresaleState {
    id: string;
    state: PresaleLifecycleState;
    config: PresaleConfig;
    progress: PresaleProgress;
    contributions: PresaleContribution[];
    isClaimable: boolean; // UI sub-mode flag
    claimableAmount?: string;
    createdAt: Date;
    updatedAt: Date;
}

export const INITIAL_PRESALE_STATE: Partial<PresaleState> = {
    state: 'idle',
    isClaimable: false,
};

/**
 * Determine if presale allows contributions
 */
export function canContributeToPresale(state: PresaleLifecycleState): boolean {
    return state === 'live';
}

/**
 * Determine if presale can be claimed
 */
export function canClaimPresale(state: PresaleLifecycleState, isClaimable: boolean): boolean {
    return (state === 'filled' || state === 'ended') && isClaimable;
}

/**
 * Determine if presale is active
 */
export function isPresaleActive(state: PresaleLifecycleState): boolean {
    return state === 'upcoming' || state === 'live';
}

/**
 * Get next valid state in presale lifecycle
 */
export function getNextPresaleState(current: PresaleLifecycleState): PresaleLifecycleState | null {
    const stateFlow: PresaleLifecycleState[] = [
        'idle',
        'draft',
        'configuring',
        'validating',
        'ready',
        'published',
        'upcoming',
        'live',
        'filled', // or 'ended'
        'archived',
    ];

    const currentIndex = stateFlow.indexOf(current);
    if (currentIndex === -1 || currentIndex === stateFlow.length - 1) {
        return null;
    }

    return stateFlow[currentIndex + 1];
}
