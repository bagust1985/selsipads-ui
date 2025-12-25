/**
 * TABS COMPONENT
 * UI ONLY — Stateless, props-driven
 * 
 * Visual tabs component for navigation
 * No business logic, no routing
 */

import React from 'react';

export interface Tab {
    id: string;
    label: string;
    icon?: React.ReactNode;
    badge?: string | number;
}

export interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
    variant?: 'default' | 'pills';
    className?: string;
}

/**
 * Tabs Component
 * Renders based on props only
 */
export function Tabs({
    tabs,
    activeTab,
    onTabChange,
    variant = 'default',
    className = '',
}: TabsProps) {
    if (variant === 'pills') {
        return (
            <div className={`flex gap-2 ${className}`}>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === tab.id
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            {tab.icon}
                            {tab.label}
                            {tab.badge && (
                                <span className="px-2 py-0.5 text-xs rounded-full bg-white bg-opacity-20">
                                    {tab.badge}
                                </span>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        );
    }

    return (
        <div className={`border-b border-gray-200 ${className}`}>
            <div className="flex gap-8">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`pb-3 font-medium transition-all relative ${activeTab === tab.id
                                ? 'text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            {tab.icon}
                            {tab.label}
                            {tab.badge && (
                                <span className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-800">
                                    {tab.badge}
                                </span>
                            )}
                        </div>
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
