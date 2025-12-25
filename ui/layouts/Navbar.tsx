/**
 * NAVBAR COMPONENT
 * UI ONLY — LAYOUT
 * 
 * Static navigation bar for public pages
 * NO auth logic, NO permission checks
 */

'use client';

import React from 'react';
import { Button, Badge } from '../components';

export interface NavbarProps {
    variant?: 'public' | 'dashboard';
}

/**
 * Navbar Component
 * Static navigation only, no auth logic
 */
export function Navbar({ variant = 'public' }: NavbarProps) {
    // UI ONLY — LAYOUT
    // Static navigation items (no auth checks)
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
                        {/* UI ONLY — LAYOUT: Static wallet button (no auth) */}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => console.log('Connect wallet (placeholder)')}
                        >
                            Connect Wallet
                        </Button>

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
