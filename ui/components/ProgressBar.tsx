/**
 * PROGRESS BAR COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual progress bar for displaying completion percentage
 * No business logic, no calculations
 */

import React from 'react';

export type ProgressVariant = 'default' | 'success' | 'warning' | 'danger';
export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressBarProps {
    percentage: number; // 0-100
    variant?: ProgressVariant;
    size?: ProgressSize;
    showLabel?: boolean;
    label?: string;
    className?: string;
}

/**
 * ProgressBar Component
 * Renders based on props only
 * Deterministic: same percentage = same visual
 */
export function ProgressBar({
    percentage,
    variant = 'default',
    size = 'md',
    showLabel = false,
    label,
    className = '',
}: ProgressBarProps) {
    // Clamp percentage between 0 and 100
    const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

    const baseStyles = 'w-full bg-gray-200 rounded-full overflow-hidden';

    const sizeStyles: Record<ProgressSize, string> = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-4',
    };

    const variantStyles: Record<ProgressVariant, string> = {
        default: 'bg-blue-600',
        success: 'bg-green-600',
        warning: 'bg-yellow-600',
        danger: 'bg-red-600',
    };

    return (
        <div className={className}>
            {showLabel && (
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">
                        {label || 'Progress'}
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                        {clampedPercentage.toFixed(1)}%
                    </span>
                </div>
            )}
            <div className={`${baseStyles} ${sizeStyles[size]}`}>
                <div
                    className={`h-full ${variantStyles[variant]} transition-all duration-300 ease-out`}
                    style={{ width: `${clampedPercentage}%` }}
                />
            </div>
        </div>
    );
}
