/**
 * COUNTDOWN TIMER COMPONENT
 * UI ONLY — Stateless with controlled state
 * 
 * TIME RULE: Uses mock utilities only
 * Never calculates real blockchain time
 */

import React, { useState, useEffect } from 'react';
import { getMockCountdown, formatCountdownPadded } from '../utils/mockTimer';
import type { CountdownTimer } from '../types';

export type CountdownVariant = 'default' | 'compact' | 'detailed';

export interface CountdownTimerProps {
    targetDate: Date;
    variant?: CountdownVariant;
    onExpire?: () => void;
    className?: string;
}

/**
 * CountdownTimer Component
 * 
 * TIME RULE: Uses mock utilities only
 * UI ONLY — MOCK
 */
export function CountdownTimerComponent({
    targetDate,
    variant = 'default',
    onExpire,
    className = '',
}: CountdownTimerProps) {
    const [countdown, setCountdown] = useState<CountdownTimer>(
        getMockCountdown(targetDate)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            const newCountdown = getMockCountdown(targetDate);
            setCountdown(newCountdown);

            if (newCountdown.isExpired && onExpire) {
                onExpire();
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [targetDate, onExpire]);

    if (countdown.isExpired) {
        return (
            <div className={`text-gray-500 font-medium ${className}`}>
                Expired
            </div>
        );
    }

    const formatted = formatCountdownPadded(countdown);

    if (variant === 'compact') {
        return (
            <div className={`font-mono text-sm ${className}`}>
                {countdown.days > 0 && `${formatted.days}d `}
                {formatted.hours}:{formatted.minutes}:{formatted.seconds}
            </div>
        );
    }

    if (variant === 'detailed') {
        return (
            <div className={`grid grid-cols-4 gap-2 ${className}`}>
                <TimeUnit value={formatted.days} label="Days" />
                <TimeUnit value={formatted.hours} label="Hours" />
                <TimeUnit value={formatted.minutes} label="Minutes" />
                <TimeUnit value={formatted.seconds} label="Seconds" />
            </div>
        );
    }

    // Default variant
    return (
        <div className={`flex items-center gap-2 font-mono text-lg ${className}`}>
            {countdown.days > 0 && (
                <>
                    <span className="font-bold">{formatted.days}</span>
                    <span className="text-gray-500">:</span>
                </>
            )}
            <span className="font-bold">{formatted.hours}</span>
            <span className="text-gray-500">:</span>
            <span className="font-bold">{formatted.minutes}</span>
            <span className="text-gray-500">:</span>
            <span className="font-bold">{formatted.seconds}</span>
        </div>
    );
}

/**
 * TimeUnit Component (for detailed variant)
 */
function TimeUnit({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <div className="bg-gray-900 text-white rounded-lg px-3 py-2 font-mono text-xl font-bold">
                {value}
            </div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
        </div>
    );
}
