/**
 * CENTRAL STATE EXPORTS
 * All UI state definitions based on summary.md
 */

// System Layer
export * from './system.state';

// Session Layer
export * from './session.state';

// Module States
export * from './presale.state';
export * from './fairlaunch.state';
export * from './vesting.state';
export * from './liquidity-lock.state';

// Error Overlay
export * from './error.state';

/**
 * ACTION RULE (from summary.md)
 * UI Button is only active if:
 * - system_state = operational
 * - session_state = authenticated
 * - module_state allows action
 */

import { SystemState, isSystemOperational } from './system.state';
import { SessionState, isSessionAuthenticated } from './session.state';

export interface ActionContext {
    systemState: SystemState;
    sessionState: SessionState;
    moduleStateAllows: boolean;
}

/**
 * Central function to determine if any CTA should be active
 * Based on summary.md - ACTION RULE (WAJIB)
 */
export function canPerformAction(context: ActionContext): boolean {
    return (
        isSystemOperational(context.systemState) &&
        isSessionAuthenticated(context.sessionState) &&
        context.moduleStateAllows
    );
}
