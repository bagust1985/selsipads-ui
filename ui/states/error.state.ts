/**
 * ERROR OVERLAY STATE
 * Based on summary.md - ERROR HANDLING
 * 
 * Error is an overlay UI, NOT a lifecycle state
 * Error does NOT change the main state
 */

export type ErrorSeverity = 'info' | 'warning' | 'error' | 'critical';

export interface ErrorState {
    id: string;
    severity: ErrorSeverity;
    title: string;
    message: string;
    code?: string;
    timestamp: Date;
    dismissible: boolean;
    actionLabel?: string;
    actionCallback?: string; // Function name or action identifier
}

export interface ErrorOverlayStore {
    errors: ErrorState[];
    activeError?: ErrorState;
}

export const INITIAL_ERROR_STATE: ErrorOverlayStore = {
    errors: [],
    activeError: undefined,
};

/**
 * Common error messages for UI
 */
export const ERROR_MESSAGES = {
    SYSTEM_MAINTENANCE: {
        severity: 'warning' as ErrorSeverity,
        title: 'System Maintenance',
        message: 'The system is currently under maintenance. Please try again later.',
        dismissible: false,
    },
    WALLET_NOT_CONNECTED: {
        severity: 'info' as ErrorSeverity,
        title: 'Wallet Not Connected',
        message: 'Please connect your wallet to continue.',
        dismissible: true,
    },
    INSUFFICIENT_BALANCE: {
        severity: 'error' as ErrorSeverity,
        title: 'Insufficient Balance',
        message: 'You do not have enough balance to complete this transaction.',
        dismissible: true,
    },
    TRANSACTION_FAILED: {
        severity: 'error' as ErrorSeverity,
        title: 'Transaction Failed',
        message: 'The transaction could not be completed. Please try again.',
        dismissible: true,
    },
    INVALID_INPUT: {
        severity: 'warning' as ErrorSeverity,
        title: 'Invalid Input',
        message: 'Please check your input and try again.',
        dismissible: true,
    },
    NETWORK_ERROR: {
        severity: 'error' as ErrorSeverity,
        title: 'Network Error',
        message: 'Unable to connect to the network. Please check your connection.',
        dismissible: true,
    },
    UNAUTHORIZED: {
        severity: 'warning' as ErrorSeverity,
        title: 'Unauthorized',
        message: 'You are not authorized to perform this action.',
        dismissible: true,
    },
    ACCOUNT_RESTRICTED: {
        severity: 'critical' as ErrorSeverity,
        title: 'Account Restricted',
        message: 'Your account has been restricted. Please contact support.',
        dismissible: false,
    },
} as const;

/**
 * Create error state from template
 */
export function createError(
    template: typeof ERROR_MESSAGES[keyof typeof ERROR_MESSAGES],
    customMessage?: string
): ErrorState {
    return {
        id: `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        severity: template.severity,
        title: template.title,
        message: customMessage || template.message,
        timestamp: new Date(),
        dismissible: template.dismissible,
    };
}
