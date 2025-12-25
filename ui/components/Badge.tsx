/**
 * BADGE COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual badge component for displaying status/labels
 * No business logic, no state mutations
 */

import React from 'react';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
    variant?: BadgeVariant;
    size?: BadgeSize;
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
}

/**
 * Base Badge Component
 * Renders based on props only
 */
export function Badge({
    variant = 'default',
    size = 'md',
    children,
    className = '',
    icon,
}: BadgeProps) {
    const baseStyles = 'inline-flex items-center gap-1 font-medium rounded-full';

    const variantStyles: Record<BadgeVariant, string> = {
        default: 'bg-blue-100 text-blue-800',
        success: 'bg-green-100 text-green-800',
        warning: 'bg-yellow-100 text-yellow-800',
        danger: 'bg-red-100 text-red-800',
        info: 'bg-cyan-100 text-cyan-800',
        neutral: 'bg-gray-100 text-gray-800',
    };

    const sizeStyles: Record<BadgeSize, string> = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3 py-1.5 text-base',
    };

    return (
        <span className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
            {icon && <span className="inline-flex">{icon}</span>}
            {children}
        </span>
    );
}
