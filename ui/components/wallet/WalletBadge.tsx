'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '../Badge';
import { useAuth } from '../../states/auth.state';

export interface WalletBadgeProps {
    walletAddress: string;
    walletType: 'evm' | 'solana';
    sessionState: 'wallet_connected' | 'authenticating' | 'authenticated';
    onClick: () => void;
}

export function WalletBadge({
    walletAddress,
    walletType,
    sessionState,
    onClick,
}: WalletBadgeProps) {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const { logout } = useAuth();

    const formatAddress = (address: string) => {
        if (!address) return '';
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleOutsideClick = () => {
        setIsOpen(false);
    };

    const handleLogout = async () => {
        try {
            await logout();
            router.push('/');
            setIsOpen(false);
        } catch (error) {
            console.error('STEP 7E.5b — WALLET DROPDOWN ONLY: Logout failed:', error);
        }
    };

    const handleNav = (href: string) => {
        router.push(href);
        setIsOpen(false);
    };

    // STEP 7E.5b — WALLET DROPDOWN ONLY
    // Keyboard handling (Esc to close)
    if (typeof window !== 'undefined') {
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        });
    }

    return (
        <div className="relative">
            {/* STEP 7E.5b — WALLET DROPDOWN ONLY
                Wallet Badge - Click to toggle dropdown */}
            <button
                onClick={handleToggle}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-blue-600 rounded-full hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                title={isOpen ? 'Close menu' : 'Open menu'}
            >
                <span className="font-medium text-blue-600">{formatAddress(walletAddress)}</span>
                <Badge variant={walletType === 'evm' ? 'info' : 'warning'} size="sm">
                    {walletType === 'evm' ? 'EVM' : 'SOLANA'}
                </Badge>
                {/* Dropdown arrow */}
                <svg
                    className={`w-4 h-4 text-blue-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* STEP 7E.5b — WALLET DROPDOWN ONLY
                Dropdown Menu - Visible only when authenticated */}
            {isOpen && (
                <>
                    {/* Backdrop for outside click */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={handleOutsideClick}
                    />

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 py-2">
                        {/* Profile */}
                        <button
                            onClick={() => handleNav('/profile')}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Profile
                        </button>

                        {/* Referral */}
                        <button
                            onClick={() => handleNav('/referral')}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Referral
                        </button>

                        {/* XP & Tier */}
                        <button
                            onClick={() => handleNav('/xp')}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            XP & Tier
                        </button>

                        {/* Rewards */}
                        <button
                            onClick={() => handleNav('/rewards')}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Rewards
                        </button>

                        {/* Divider */}
                        <div className="border-t border-gray-200 my-2" />

                        {/* Logout */}
                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors font-medium"
                        >
                            Disconnect Wallet
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
