/**
 * GLOBAL TYPE DEFINITIONS
 * Common types used across the UI
 * Based on summary.md specifications
 */

/**
 * Supported blockchain networks
 */
export type ChainType = 'ethereum' | 'bsc' | 'polygon' | 'solana';

/**
 * Wallet types
 */
export type WalletType = 'evm' | 'solana';

/**
 * Project types
 */
export type ProjectType = 'presale' | 'fairlaunch';

/**
 * Common timestamp interface
 */
export interface Timestamps {
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Pagination interface
 */
export interface Pagination {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}

/**
 * Filter options for project lists
 */
export interface ProjectFilters {
    chain?: ChainType;
    state?: string;
    search?: string;
    sortBy?: 'createdAt' | 'endTime' | 'raised' | 'contributors';
    sortOrder?: 'asc' | 'desc';
}

/**
 * Mock transaction response
 */
export interface MockTransaction {
    hash: string;
    from: string;
    to: string;
    value: string;
    timestamp: Date;
    status: 'pending' | 'success' | 'failed';
}

/**
 * Mock countdown timer
 */
export interface CountdownTimer {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
}

/**
 * Calculate countdown from target date
 */
export function calculateCountdown(targetDate: Date, currentDate: Date = new Date()): CountdownTimer {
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
 * Format large numbers with K, M, B suffixes
 */
export function formatNumber(num: number | string): string {
    const n = typeof num === 'string' ? parseFloat(num) : num;

    if (n >= 1_000_000_000) {
        return `${(n / 1_000_000_000).toFixed(2)}B`;
    }
    if (n >= 1_000_000) {
        return `${(n / 1_000_000).toFixed(2)}M`;
    }
    if (n >= 1_000) {
        return `${(n / 1_000).toFixed(2)}K`;
    }
    return n.toFixed(2);
}

/**
 * Format wallet address
 */
export function formatAddress(address: string, startChars: number = 6, endChars: number = 4): string {
    if (address.length <= startChars + endChars) {
        return address;
    }
    return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Generate mock transaction hash
 */
export function generateMockTxHash(prefix: string = '0x'): string {
    const chars = '0123456789abcdef';
    let hash = prefix;
    for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
}

/**
 * Generate mock wallet address
 */
export function generateMockAddress(type: WalletType = 'evm'): string {
    if (type === 'solana') {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let address = '';
        for (let i = 0; i < 44; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
        return address;
    }
    return generateMockTxHash('0x').slice(0, 42);
}

/**
 * Calculate percentage
 */
export function calculatePercentage(current: number | string, total: number | string): number {
    const curr = typeof current === 'string' ? parseFloat(current) : current;
    const tot = typeof total === 'string' ? parseFloat(total) : total;

    if (tot === 0) return 0;
    return Math.min((curr / tot) * 100, 100);
}
