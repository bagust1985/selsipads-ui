/**
 * PRESALE DETAIL PAGE (READ-ONLY)
 * UI ONLY — MOCK
 * 
 * Displays detailed presale information from mock data
 * NO business logic, NO simulations, NO state mutations
 * STRICTLY READ-ONLY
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
    Button,
} from '../../components';
import type { PresaleState } from '../../states';
import { formatAddress } from '../../utils/fakeTx';
import presaleMockData from '../../mocks/presale.mock.json';

// UI ONLY — MOCK
// For demo purposes, we'll use the first presale
const mockPresale = presaleMockData[0] as PresaleState;

export function PresaleDetailPage() {
    const [activeTab, setActiveTab] = useState<'overview' | 'contributions'>('overview');

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    size="sm"
                    className="mb-4"
                    onClick={() => console.log('Navigate back')}
                >
                    ← Back to List
                </Button>

                {/* Header */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {mockPresale.config.tokenName}
                            </h1>
                            <p className="text-xl text-gray-600">{mockPresale.config.tokenSymbol}</p>
                        </div>
                        <div className="flex gap-2">
                            <Badge variant="info">{mockPresale.config.chain.toUpperCase()}</Badge>
                            <StatusBadge state={mockPresale.state} />
                        </div>
                    </div>

                    {/* Token Address */}
                    <div className="mb-4">
                        <p className="text-sm text-gray-500">Token Address</p>
                        <p className="font-mono text-sm">{formatAddress(mockPresale.config.tokenAddress)}</p>
                    </div>

                    {/* Progress */}
                    <ProgressBar
                        percentage={mockPresale.progress.percentage}
                        variant={mockPresale.progress.percentage >= 100 ? 'success' : 'default'}
                        showLabel
                        label="Presale Progress"
                        size="lg"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                        <span className="font-semibold">
                            {mockPresale.progress.raised} / {mockPresale.progress.goal}
                        </span>
                        <span>{mockPresale.progress.contributorsCount} contributors</span>
                    </div>

                    {/* Countdown */}
                    {(mockPresale.state === 'live' || mockPresale.state === 'upcoming') && (
                        <div className="mt-6">
                            <p className="text-sm text-gray-600 mb-2">
                                {mockPresale.state === 'upcoming' ? 'Starts in:' : 'Ends in:'}
                            </p>
                            <CountdownTimerComponent
                                targetDate={new Date(
                                    mockPresale.state === 'upcoming'
                                        ? mockPresale.config.startTime
                                        : mockPresale.config.endTime
                                )}
                                variant="detailed"
                            />
                        </div>
                    )}

                    {/* READ-ONLY: Display-only button (no action) */}
                    <div className="mt-6">
                        <Button
                            variant="primary"
                            size="lg"
                            fullWidth
                            isDisabled
                        >
                            {mockPresale.state === 'live' ? 'Contribute (Connect Wallet)' :
                                mockPresale.state === 'upcoming' ? 'Presale Not Started' :
                                    mockPresale.isClaimable ? 'Claim Tokens (Connect Wallet)' :
                                        'Presale Ended'}
                        </Button>
                        <p className="text-xs text-gray-500 text-center mt-2">
                            UI ONLY — MOCK (No wallet integration)
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <Tabs
                    tabs={[
                        { id: 'overview', label: 'Overview' },
                        { id: 'contributions', label: 'Contributions', badge: mockPresale.contributions.length },
                    ]}
                    activeTab={activeTab}
                    onTabChange={(id) => setActiveTab(id as typeof activeTab)}
                    className="mb-6"
                />

                {/* Tab Content */}
                {activeTab === 'overview' && <OverviewTab presale={mockPresale} />}
                {activeTab === 'contributions' && <ContributionsTab presale={mockPresale} />}
            </div>
        </div>
    );
}

/**
 * Overview Tab Component
 * UI ONLY — MOCK (READ-ONLY)
 */
function OverviewTab({ presale }: { presale: PresaleState }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Presale Information */}
            <Card variant="bordered">
                <h3 className="text-lg font-semibold mb-4">Presale Information</h3>
                <div className="space-y-3">
                    <InfoRow label="Presale Rate" value={`${presale.config.presaleRate} ${presale.config.tokenSymbol}`} />
                    <InfoRow label="Soft Cap" value={presale.config.softCap} />
                    <InfoRow label="Hard Cap" value={presale.config.hardCap} />
                    <InfoRow label="Min Contribution" value={presale.config.minContribution} />
                    <InfoRow label="Max Contribution" value={presale.config.maxContribution} />
                    <InfoRow
                        label="Start Time"
                        value={new Date(presale.config.startTime).toLocaleString()}
                    />
                    <InfoRow
                        label="End Time"
                        value={new Date(presale.config.endTime).toLocaleString()}
                    />
                </div>
            </Card>

            {/* Token Information */}
            <Card variant="bordered">
                <h3 className="text-lg font-semibold mb-4">Token Information</h3>
                <div className="space-y-3">
                    <InfoRow label="Name" value={presale.config.tokenName} />
                    <InfoRow label="Symbol" value={presale.config.tokenSymbol} />
                    <InfoRow label="Total Supply" value={presale.config.totalSupply} />
                    <InfoRow label="Chain" value={presale.config.chain.toUpperCase()} />
                    <InfoRow
                        label="Address"
                        value={formatAddress(presale.config.tokenAddress)}
                        mono
                    />
                </div>
            </Card>

            {/* Liquidity Information */}
            <Card variant="bordered">
                <h3 className="text-lg font-semibold mb-4">Liquidity Information</h3>
                <div className="space-y-3">
                    <InfoRow label="Liquidity %" value={`${presale.config.liquidityPercent}%`} />
                    <InfoRow label="Lock Duration" value={`${presale.config.lockDuration} days`} />
                </div>
            </Card>

            {/* Claim Information (READ-ONLY) */}
            {presale.isClaimable && (
                <Card variant="bordered">
                    <h3 className="text-lg font-semibold mb-4">Claim Information</h3>
                    <div className="space-y-3">
                        <InfoRow label="Status" value="Claimable" />
                        {presale.claimableAmount && (
                            <InfoRow label="Claimable Amount" value={`${presale.claimableAmount} ${presale.config.tokenSymbol}`} />
                        )}
                    </div>
                    {/* READ-ONLY: Display-only button */}
                    <Button variant="primary" fullWidth className="mt-4" isDisabled>
                        Claim Tokens (Connect Wallet)
                    </Button>
                    <p className="text-xs text-gray-500 text-center mt-2">
                        UI ONLY — MOCK
                    </p>
                </Card>
            )}
        </div>
    );
}

/**
 * Contributions Tab Component
 * UI ONLY — MOCK (READ-ONLY)
 */
function ContributionsTab({ presale }: { presale: PresaleState }) {
    return (
        <Card variant="bordered">
            <h3 className="text-lg font-semibold mb-4">Recent Contributions</h3>
            {presale.contributions.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No contributions yet</p>
            ) : (
                <div className="space-y-3">
                    {presale.contributions.map((contribution, index) => (
                        <div
                            key={index}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                        >
                            <div>
                                <p className="font-mono text-sm">{formatAddress(contribution.address)}</p>
                                <p className="text-xs text-gray-500">
                                    {new Date(contribution.timestamp).toLocaleString()}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold">{contribution.amount}</p>
                                <p className="text-xs text-gray-500 font-mono">
                                    {formatAddress(contribution.txHash, 8, 6)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
}

/**
 * Info Row Component
 * UI ONLY — MOCK
 */
function InfoRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-gray-600">{label}</span>
            <span className={`font-semibold ${mono ? 'font-mono text-sm' : ''}`}>{value}</span>
        </div>
    );
}
