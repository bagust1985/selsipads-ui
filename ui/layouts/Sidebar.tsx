/**
 * SIDEBAR COMPONENT
 * UI ONLY — LAYOUT
 * 
 * Static sidebar for dashboard layout
 * NO auth logic, NO permission checks
 */

'use client';

import React from 'react';
import { Badge } from '../components';

export interface SidebarProps {
    className?: string;
}

/**
 * Sidebar Component
 * Static navigation only, no auth logic
 */
export function Sidebar({ className = '' }: SidebarProps) {
    // UI ONLY — LAYOUT
    // Static sidebar items (no permission checks)
    const sidebarSections = [
        {
            title: 'Overview',
            items: [
                { label: 'Dashboard', icon: '📊', href: '/dashboard' },
                { label: 'Analytics', icon: '📈', href: '/dashboard/analytics' },
            ],
        },
        {
            title: 'My Projects',
            items: [
                { label: 'Presales', icon: '🚀', href: '/dashboard/presales' },
                { label: 'Fairlaunches', icon: '⚡', href: '/dashboard/fairlaunches' },
                { label: 'Vesting', icon: '⏰', href: '/dashboard/vesting' },
                { label: 'Liquidity Locks', icon: '🔒', href: '/dashboard/locks' },
            ],
        },
        {
            title: 'Participation',
            items: [
                { label: 'My Contributions', icon: '💰', href: '/dashboard/contributions' },
                { label: 'Claimable Tokens', icon: '🎁', href: '/dashboard/claims' },
            ],
        },
    ];

    return (
        <aside className={`w-64 bg-white border-r border-gray-200 ${className}`}>
            <div className="h-full overflow-y-auto py-6 px-4">
                {/* Sidebar Header */}
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
                    <Badge variant="info" size="sm" className="mt-1">
                        UI ONLY
                    </Badge>
                </div>

                {/* Sidebar Sections */}
                <div className="space-y-6">
                    {sidebarSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                {section.title}
                            </h3>
                            <nav className="space-y-1">
                                {section.items.map((item) => (
                                    <button
                                        key={item.href}
                                        onClick={() => console.log('Navigate to:', item.href)}
                                        className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-blue-600 transition-colors"
                                    >
                                        <span className="mr-3 text-lg">{item.icon}</span>
                                        {item.label}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    <button
                        onClick={() => console.log('Navigate to settings')}
                        className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
                    >
                        <span className="mr-3 text-lg">⚙️</span>
                        Settings
                    </button>
                </div>
            </div>
        </aside>
    );
}
