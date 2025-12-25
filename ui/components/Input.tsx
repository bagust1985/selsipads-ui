/**
 * INPUT COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual input field component
 * No business logic, no validation
 */

import React from 'react';

export type InputVariant = 'default' | 'error' | 'success';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    variant?: InputVariant;
    size?: InputSize;
    label?: string;
    helperText?: string;
    errorText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

/**
 * Input Component
 * Renders based on props only
 */
export function Input({
    variant = 'default',
    size = 'md',
    label,
    helperText,
    errorText,
    leftIcon,
    rightIcon,
    className = '',
    ...props
}: InputProps) {
    // UX POLISH ONLY: Enhanced visual states
    const baseStyles = 'w-full rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 placeholder:text-gray-400 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60';

    const variantStyles: Record<InputVariant, string> = {
        default: 'border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-blue-500',
        error: 'border-red-500 hover:border-red-600 focus:border-red-500 focus:ring-red-500',
        success: 'border-green-500 hover:border-green-600 focus:border-green-500 focus:ring-green-500',
    };

    const sizeStyles: Record<InputSize, string> = {
        sm: 'px-3 py-2 text-sm min-h-[36px]',
        md: 'px-4 py-2.5 text-base min-h-[42px]',
        lg: 'px-5 py-3 text-lg min-h-[48px]',
    };

    const actualVariant = errorText ? 'error' : variant;

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}

            <div className="relative">
                {leftIcon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        {leftIcon}
                    </div>
                )}

                <input
                    className={`${baseStyles} ${variantStyles[actualVariant]} ${sizeStyles[size]} ${leftIcon ? 'pl-10' : ''
                        } ${rightIcon ? 'pr-10' : ''}`}
                    {...props}
                />

                {rightIcon && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        {rightIcon}
                    </div>
                )}
            </div>

            {errorText && (
                <p className="mt-1 text-sm text-red-600">{errorText}</p>
            )}

            {helperText && !errorText && (
                <p className="mt-1 text-sm text-gray-500">{helperText}</p>
            )}
        </div>
    );
}
