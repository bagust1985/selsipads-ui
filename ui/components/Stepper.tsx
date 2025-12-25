/**
 * STEPPER COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual stepper for displaying multi-step processes
 * No business logic, no state mutations
 */

import React from 'react';

export type StepStatus = 'completed' | 'current' | 'upcoming' | 'error';

export interface Step {
    id: string;
    label: string;
    description?: string;
    status: StepStatus;
}

export interface StepperProps {
    steps: Step[];
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}

/**
 * Stepper Component
 * Renders based on props only
 * Deterministic: same steps = same visual
 */
export function Stepper({
    steps,
    orientation = 'horizontal',
    className = '',
}: StepperProps) {
    if (orientation === 'vertical') {
        return (
            <div className={`space-y-4 ${className}`}>
                {steps.map((step, index) => (
                    <VerticalStepItem
                        key={step.id}
                        step={step}
                        isLast={index === steps.length - 1}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className={`flex items-center ${className}`}>
            {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                    <HorizontalStepItem step={step} stepNumber={index + 1} />
                    {index < steps.length - 1 && <StepConnector />}
                </React.Fragment>
            ))}
        </div>
    );
}

/**
 * Horizontal Step Item
 */
function HorizontalStepItem({ step, stepNumber }: { step: Step; stepNumber: number }) {
    const statusStyles: Record<StepStatus, { circle: string; text: string }> = {
        completed: {
            circle: 'bg-green-600 text-white',
            text: 'text-green-600',
        },
        current: {
            circle: 'bg-blue-600 text-white',
            text: 'text-blue-600',
        },
        upcoming: {
            circle: 'bg-gray-300 text-gray-600',
            text: 'text-gray-500',
        },
        error: {
            circle: 'bg-red-600 text-white',
            text: 'text-red-600',
        },
    };

    const styles = statusStyles[step.status];

    return (
        <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${styles.circle}`}>
                {step.status === 'completed' ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                        />
                    </svg>
                ) : step.status === 'error' ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                ) : (
                    stepNumber
                )}
            </div>
            <div className={`mt-2 text-sm font-medium ${styles.text}`}>
                {step.label}
            </div>
            {step.description && (
                <div className="mt-1 text-xs text-gray-500 text-center max-w-[120px]">
                    {step.description}
                </div>
            )}
        </div>
    );
}

/**
 * Vertical Step Item
 */
function VerticalStepItem({ step, isLast }: { step: Step; isLast: boolean }) {
    const statusStyles: Record<StepStatus, { circle: string; text: string; line: string }> = {
        completed: {
            circle: 'bg-green-600 text-white',
            text: 'text-green-600',
            line: 'bg-green-600',
        },
        current: {
            circle: 'bg-blue-600 text-white',
            text: 'text-blue-600',
            line: 'bg-gray-300',
        },
        upcoming: {
            circle: 'bg-gray-300 text-gray-600',
            text: 'text-gray-500',
            line: 'bg-gray-300',
        },
        error: {
            circle: 'bg-red-600 text-white',
            text: 'text-red-600',
            line: 'bg-red-300',
        },
    };

    const styles = statusStyles[step.status];

    return (
        <div className="flex gap-4">
            <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${styles.circle}`}>
                    {step.status === 'completed' ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ) : step.status === 'error' ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ) : (
                        '•'
                    )}
                </div>
                {!isLast && <div className={`w-0.5 flex-1 min-h-[40px] ${styles.line}`} />}
            </div>
            <div className="flex-1 pb-8">
                <div className={`font-medium ${styles.text}`}>{step.label}</div>
                {step.description && (
                    <div className="mt-1 text-sm text-gray-500">{step.description}</div>
                )}
            </div>
        </div>
    );
}

/**
 * Step Connector (for horizontal stepper)
 */
function StepConnector() {
    return <div className="flex-1 h-0.5 bg-gray-300 mx-2 min-w-[40px]" />;
}
