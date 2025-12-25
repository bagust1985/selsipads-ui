/**
 * MOCK TIMER UTILITIES
 * UI ONLY — MOCK
 * 
 * All timers are FAKE and for UI display only.
 * No real blockchain time calculations.
 */

import { CountdownTimer } from '../types';

/**
 * Calculate mock countdown from target date
 * This is for UI display only
 */
export function getMockCountdown(targetDate: Date, currentDate: Date = new Date()): CountdownTimer {
    const diff = targetDate.getTime() - currentDate.getTime();

    if (diff <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            isExpired: true,
        };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return {
        days,
        hours,
        minutes,
        seconds,
        isExpired: false,
    };
}

/**
 * Format countdown for display
 */
export function formatCountdown(countdown: CountdownTimer): string {
    if (countdown.isExpired) {
        return 'Expired';
    }

    const parts: string[] = [];

    if (countdown.days > 0) {
        parts.push(`${countdown.days}d`);
    }
    if (countdown.hours > 0 || countdown.days > 0) {
        parts.push(`${countdown.hours}h`);
    }
    if (countdown.minutes > 0 || countdown.hours > 0 || countdown.days > 0) {
        parts.push(`${countdown.minutes}m`);
    }
    parts.push(`${countdown.seconds}s`);

    return parts.join(' ');
}

/**
 * Format countdown with zero padding
 */
export function formatCountdownPadded(countdown: CountdownTimer): {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
} {
    return {
        days: countdown.days.toString().padStart(2, '0'),
        hours: countdown.hours.toString().padStart(2, '0'),
        minutes: countdown.minutes.toString().padStart(2, '0'),
        seconds: countdown.seconds.toString().padStart(2, '0'),
    };
}
