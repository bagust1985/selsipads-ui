/**
 * LOADING OVERLAY COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual loading overlay
 * No business logic
 */

import React from 'react';

export interface LoadingOverlayProps {
    isLoading: boolean;
    message?: string;
    fullScreen?: boolean;
}

/**
 * LoadingOverlay Component
 * Renders based on props only
 */
export function LoadingOverlay({
    isLoading,
    message = 'Loading...',
    fullScreen = false,
}: LoadingOverlayProps) {
    if (!isLoading) return null;

    const containerClass = fullScreen
        ? 'fixed inset-0 z-50'
        : 'absolute inset-0 z-10';

    return (
        <div className={containerClass}>
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="bg-white rounded-lg p-6 shadow-xl flex flex-col items-center gap-4">
                    <Spinner />
                    <p className="text-gray-700 font-medium">{message}</p>
                </div>
            </div>
        </div>
    );
}

function Spinner() {
    return (
        <svg
            className="animate-spin h-10 w-10 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
        </svg>
    );
}
