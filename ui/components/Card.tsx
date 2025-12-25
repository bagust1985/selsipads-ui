/**
 * CARD COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual card container component
 * No business logic
 */

import React from 'react';

export type CardVariant = 'default' | 'bordered' | 'elevated';

export interface CardProps {
    variant?: CardVariant;
    children: React.ReactNode;
    className?: string;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onClick?: () => void;
}

/**
 * Card Component
 * Renders based on props only
 */
export function Card({
    variant = 'default',
    children,
    className = '',
    header,
    footer,
    onClick,
}: CardProps) {
    // UX POLISH ONLY: Enhanced visual states
    const baseStyles = 'bg-white rounded-xl overflow-hidden transition-all duration-200';

    const variantStyles: Record<CardVariant, string> = {
        default: 'border border-gray-100',
        bordered: 'border-2 border-gray-200',
        elevated: 'shadow-md hover:shadow-lg',
    };

    const interactiveStyles = onClick ? 'cursor-pointer hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]' : '';

    return (
        <div
            className={`${baseStyles} ${variantStyles[variant]} ${interactiveStyles} ${className}`}
            onClick={onClick}
        >
            {header && (
                <div className="px-6 py-4 border-b border-gray-200">
                    {header}
                </div>
            )}

            <div className="px-6 py-4">
                {children}
            </div>

            {footer && (
                <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                    {footer}
                </div>
            )}
        </div>
    );
}
