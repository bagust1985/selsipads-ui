/**
 * PRESALE LIST PAGE
 * UI ONLY — MOCK
 * 
 * Displays list of presales from mock data
 * No API calls, no backend assumptions
 */

'use client';

import React, { useState } from 'react';
import {
    Card,
    Badge,
    StatusBadge,
    ProgressBar,
    CountdownTimerComponent,
    Tabs,
    Input,
    Button,
} from '../../components';
import type { PresaleState } from '../../states';
import presaleMockData from '../../mocks/presale.mock.json';

// UI ONLY — MOCK
// Mock data is the source of truth
const mockPresales = presaleMockData as PresaleState[];

export function PresaleListPage() {
    const [activeTab, setActiveTab] = useState<'all' | 'live' | 'upcoming' | 'ended'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // UI ONLY — MOCK
    // Filter presales based on tab and search
    const filteredPresales = mockPresales.filter((presale) => {
        // Filter by tab
        if (activeTab === 'live' && presale.state !== 'live') return false;
        if (activeTab === 'upcoming' && presale.state !== 'upcoming') return false;
        if (activeTab === 'ended' && presale.state !== 'ended') return false;

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            return (
                presale.config.tokenName.toLowerCase().includes(query) ||
                presale.config.tokenSymbol.toLowerCase().includes(query)
            );
        }

        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Presale Projects</h1>
                    <p className="text-gray-600">Browse and participate in token presales</p>
                </div>

                {/* Tabs */}
                <Tabs
                    tabs={[
                        { id: 'all', label: 'All', badge: mockPresales.length },
                        { id: 'live', label: 'Live', badge: mockPresales.filter(p => p.state === 'live').length },
                        { id: 'upcoming', label: 'Upcoming', badge: mockPresales.filter(p => p.state === 'upcoming').length },
                        { id: 'ended', label: 'Ended', badge: mockPresales.filter(p => p.state === 'ended').length },
                    ]}
                    activeTab={activeTab}
                    onTabChange={(id) => setActiveTab(id as typeof activeTab)}
                    className="mb-6"
                />

                {/* Search */}
                <Input
                    placeholder="Search by token name or symbol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="mb-6"
                    leftIcon={
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    }
                />

                {/* Presale Grid */}
                {filteredPresales.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No presales found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPresales.map((presale) => (
                            <PresaleCard key={presale.id} presale={presale} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

/**
 * Presale Card Component
 * UI ONLY — MOCK
 */
function PresaleCard({ presale }: { presale: PresaleState }) {
    // UI ONLY — MOCK
    // Navigation is static/dummy only
    const handleViewDetails = () => {
        console.log('Navigate to presale detail:', presale.id);
        // TODO: Add navigation when routing is implemented
    };

    return (
        <Card
            variant="elevated"
            onClick={handleViewDetails}
            className="hover:shadow-2xl transition-shadow cursor-pointer"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">{presale.config.tokenName}</h3>
                    <p className="text-gray-600">{presale.config.tokenSymbol}</p>
                </div>
                <Badge variant="info" size="sm">
                    {presale.config.chain.toUpperCase()}
                </Badge>
            </div>

            {/* Status */}
            <div className="mb-4">
                <StatusBadge state={presale.state} />
            </div>

            {/* Progress */}
            <div className="mb-4">
                <ProgressBar
                    percentage={presale.progress.percentage}
                    variant={presale.progress.percentage >= 100 ? 'success' : 'default'}
                    showLabel
                    label="Progress"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>{presale.progress.raised} / {presale.progress.goal}</span>
                    <span>{presale.progress.contributorsCount} contributors</span>
                </div>
            </div>

            {/* Countdown */}
            {(presale.state === 'live' || presale.state === 'upcoming') && (
                <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">
                        {presale.state === 'upcoming' ? 'Starts in:' : 'Ends in:'}
                    </p>
                    <CountdownTimerComponent
                        targetDate={new Date(presale.state === 'upcoming' ? presale.config.startTime : presale.config.endTime)}
                        variant="compact"
                    />
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                    <p className="text-xs text-gray-500">Soft Cap</p>
                    <p className="font-semibold">{presale.config.softCap}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Hard Cap</p>
                    <p className="font-semibold">{presale.config.hardCap}</p>
                </div>
            </div>

            {/* View Details Button */}
            <Button
                variant="outline"
                size="sm"
                fullWidth
                className="mt-4"
                onClick={(e) => {
                    e.stopPropagation();
                    handleViewDetails();
                }}
            >
                View Details
            </Button>
        </Card>
    );
}
