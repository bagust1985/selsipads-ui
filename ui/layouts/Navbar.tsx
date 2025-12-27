/**
 * NAVBAR COMPONENT
 * UI ONLY — LAYOUT
 * 
 * Static navigation bar for public pages
 * STEP 7E.5 — UI AUTH INTEGRATION ONLY
 */

'use client';

import { useState } from 'react';
import { Button, Badge, ConnectWalletButton, WalletBadge, WalletSelectModal } from '../components';
import { useAuth } from '../states/auth.state';

export interface NavbarProps {
    variant?: 'public' | 'dashboard';
}

export function Navbar({ variant = 'public' }: NavbarProps) {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { authState, logout } = useAuth();

    const publicNavItems = [
        { label: 'Home', href: '/' },
        { label: 'Presale', href: '/presale' },
        { label: 'Fairlaunch', href: '/fairlaunch' },
        { label: 'Vesting', href: '/vesting' },
        { label: 'Liquidity Lock', href: '/liquidity-lock' },
    ];

    const dashboardNavItems = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'My Projects', href: '/dashboard/projects' },
        { label: 'My Contributions', href: '/dashboard/contributions' },
    ];

    const navItems = variant === 'dashboard' ? dashboardNavItems : publicNavItems;

    const handleConnectWallet = () => {
        setIsWalletModalOpen(true);
    };

    const handleDisconnect = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Logout failed:', error);
        }
    };

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <button
                            onClick={() => console.log('Navigate to home')}
                            className="text-2xl font-bold text-blue-600 hover:text-blue-700"
                        >
                            SELSIPADS
                        </button>
                        <Badge variant="info" size="sm" className="ml-2">
                            UI ONLY
                        </Badge>
                    </div>

                    {/* Navigation Items */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.href}
                                onClick={() => console.log('Navigate to:', item.href)}
                                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        {authState.status === 'guest' ? (
                            <ConnectWalletButton
                                sessionState={authState.status}
                                onClick={handleConnectWallet}
                                variant="outline"
                                size="sm"
                            />
                        ) : (
                            <WalletBadge
                                walletAddress={authState.user?.wallet?.address || '0x1234567890123456789012345678901234567890'}
                                walletType={authState.user?.wallet?.type === 'evm' ? 'evm' : 'solana'}
                                sessionState={authState.status}
                                onClick={handleDisconnect}
                            />
                        )}

                        {variant === 'public' && (
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => console.log('Navigate to create presale')}
                            >
                                Create Presale
                            </Button>
                        )}
                    </div>

                    <WalletSelectModal
                        isOpen={isWalletModalOpen}
                        onClose={() => setIsWalletModalOpen(false)}
                    />

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
                        onClick={() => console.log('Toggle mobile menu')}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
