/**
 * SYSTEM STATE LAYER
 * Controls global system availability
 * Based on summary.md - GLOBAL UI LAYERS
 */

export type SystemState = 'booting' | 'maintenance' | 'degraded' | 'operational';

export interface SystemStateStore {
    state: SystemState;
    message?: string;
    estimatedRecoveryTime?: Date;
}

export const INITIAL_SYSTEM_STATE: SystemStateStore = {
    state: 'operational',
    message: undefined,
    estimatedRecoveryTime: undefined,
};

/**
 * System state determines if any UI actions are allowed
 * Only 'operational' allows user interactions
 */
export function isSystemOperational(state: SystemState): boolean {
    return state === 'operational';
}
