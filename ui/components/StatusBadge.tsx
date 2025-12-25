/**
 * STATUS BADGE COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Displays lifecycle state as a visual badge
 * No business logic, only visual mapping
 */

import React from 'react';
import { Badge, BadgeVariant } from './Badge';
import type {
    PresaleLifecycleState,
    FairlaunchLifecycleState,
    VestingLifecycleState,
    LiquidityLockLifecycleState,
    SystemState,
    SessionState,
} from '../states';

type LifecycleState =
    | PresaleLifecycleState
    | FairlaunchLifecycleState
    | VestingLifecycleState
    | LiquidityLockLifecycleState
    | SystemState
    | SessionState;

export interface StatusBadgeProps {
    state: LifecycleState;
    className?: string;
}

/**
 * Map lifecycle states to badge variants
 * UI ONLY — MOCK
 */
function getStateVariant(state: LifecycleState): BadgeVariant {
    // Active/Live states
    if (state === 'live' || state === 'active' || state === 'operational' || state === 'authenticated') {
        return 'success';
    }

    // Upcoming/Published states
    if (state === 'upcoming' || state === 'published' || state === 'ready' || state === 'wallet_connected') {
        return 'info';
    }

    // Ended/Archived states
    if (state === 'ended' || state === 'archived' || state === 'filled') {
        return 'neutral';
    }

    // Draft/Configuring states
    if (state === 'draft' || state === 'configuring' || state === 'validating' || state === 'idle') {
        return 'warning';
    }

    // Error/Restricted states
    if (state === 'paused' || state === 'restricted' || state === 'banned' || state === 'maintenance' || state === 'degraded') {
        return 'danger';
    }

    // Guest/Booting states
    if (state === 'guest' || state === 'booting') {
        return 'default';
    }

    return 'default';
}

/**
 * Format state for display
 */
function formatState(state: LifecycleState): string {
    return state
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * StatusBadge Component
 * Renders lifecycle state as a badge
 * Deterministic: same state = same output
 */
export function StatusBadge({ state, className }: StatusBadgeProps) {
    const variant = getStateVariant(state);
    const label = formatState(state);

    return (
        <Badge variant={variant} className={className}>
            {label}
        </Badge>
    );
}
