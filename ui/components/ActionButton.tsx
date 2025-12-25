/**
 * ACTION BUTTON COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Button that respects action rules from summary.md
 * Uses canPerformAction() for enable/disable logic
 */

import React from 'react';
import { Button, ButtonProps } from './Button';
import { canPerformAction, ActionContext } from '../states';

export interface ActionButtonProps extends Omit<ButtonProps, 'isDisabled'> {
    actionContext: ActionContext;
    disabledMessage?: string;
}

/**
 * ActionButton Component
 * 
 * RULE: All CTA enable/disable decisions MUST go through canPerformAction()
 * No inline logic allowed
 * 
 * Deterministic: same context = same enabled state
 */
export function ActionButton({
    actionContext,
    disabledMessage,
    children,
    ...buttonProps
}: ActionButtonProps) {
    const canPerform = canPerformAction(actionContext);

    return (
        <div className="relative inline-block">
            <Button
                {...buttonProps}
                isDisabled={!canPerform}
            >
                {children}
            </Button>

            {!canPerform && disabledMessage && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    {disabledMessage}
                </div>
            )}
        </div>
    );
}
