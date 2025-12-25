/**
 * ERROR OVERLAY COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Based on summary.md - ERROR HANDLING
 * Error is an overlay UI, NOT a lifecycle state
 */

import React from 'react';
import { ErrorState, ErrorSeverity } from '../states';

export interface ErrorOverlayProps {
    error: ErrorState;
    onDismiss?: () => void;
    onAction?: () => void;
}

/**
 * ErrorOverlay Component
 * Renders error as overlay, does NOT change state
 */
export function ErrorOverlay({ error, onDismiss, onAction }: ErrorOverlayProps) {
    const severityStyles: Record<ErrorSeverity, { bg: string; border: string; icon: string }> = {
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-500',
            icon: 'text-blue-500',
        },
        warning: {
            bg: 'bg-yellow-50',
            border: 'border-yellow-500',
            icon: 'text-yellow-500',
        },
        error: {
            bg: 'bg-red-50',
            border: 'border-red-500',
            icon: 'text-red-500',
        },
        critical: {
            bg: 'bg-red-100',
            border: 'border-red-700',
            icon: 'text-red-700',
        },
    };

    const styles = severityStyles[error.severity];

    return (
        <div className={`${styles.bg} border-l-4 ${styles.border} p-4 rounded-r-lg shadow-lg`}>
            <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`flex-shrink-0 ${styles.icon}`}>
                    {error.severity === 'info' && <InfoIcon />}
                    {error.severity === 'warning' && <WarningIcon />}
                    {(error.severity === 'error' || error.severity === 'critical') && <ErrorIcon />}
                </div>

                {/* Content */}
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{error.title}</h3>
                    <p className="mt-1 text-sm text-gray-700">{error.message}</p>
                    {error.code && (
                        <p className="mt-1 text-xs text-gray-500 font-mono">Code: {error.code}</p>
                    )}

                    {/* Actions */}
                    {(error.actionLabel || error.dismissible) && (
                        <div className="mt-3 flex gap-2">
                            {error.actionLabel && onAction && (
                                <button
                                    onClick={onAction}
                                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                                >
                                    {error.actionLabel}
                                </button>
                            )}
                            {error.dismissible && onDismiss && (
                                <button
                                    onClick={onDismiss}
                                    className="text-sm font-medium text-gray-600 hover:text-gray-700"
                                >
                                    Dismiss
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Close button */}
                {error.dismissible && onDismiss && (
                    <button
                        onClick={onDismiss}
                        className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

function InfoIcon() {
    return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
            />
        </svg>
    );
}

function WarningIcon() {
    return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
            />
        </svg>
    );
}

function ErrorIcon() {
    return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
            />
        </svg>
    );
}
