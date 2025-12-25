/**
 * FAKE TRANSACTION UTILITIES
 * UI ONLY — MOCK
 * 
 * All transactions are FAKE and for UI display only.
 * No real blockchain interactions.
 */

import { MockTransaction } from '../types';

/**
 * Generate a fake transaction hash
 */
export function generateFakeTxHash(prefix: string = '0x'): string {
    const chars = '0123456789abcdef';
    let hash = prefix;
    for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
}

/**
 * Generate a fake wallet address
 */
export function generateFakeAddress(type: 'evm' | 'solana' = 'evm'): string {
    if (type === 'solana') {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let address = '';
        for (let i = 0; i < 44; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
        return address;
    }
    return generateFakeTxHash('0x').slice(0, 42);
}

/**
 * Create a fake transaction object
 */
export function createFakeTransaction(
    from: string,
    to: string,
    value: string
): MockTransaction {
    return {
        hash: generateFakeTxHash(),
        from,
        to,
        value,
        timestamp: new Date(),
        status: 'pending',
    };
}

/**
 * Simulate transaction status change (for UI only)
 */
export function simulateTxStatusChange(
    tx: MockTransaction,
    delay: number = 2000
): Promise<MockTransaction> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                ...tx,
                status: Math.random() > 0.1 ? 'success' : 'failed',
            });
        }, delay);
    });
}

/**
 * Format address for display
 */
export function formatAddress(address: string, startChars: number = 6, endChars: number = 4): string {
    if (address.length <= startChars + endChars) {
        return address;
    }
    return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Format transaction hash for display
 */
export function formatTxHash(hash: string, startChars: number = 8, endChars: number = 6): string {
    return formatAddress(hash, startChars, endChars);
}
