/**
 * XP & TIER PAGE
 * UI ONLY — MOCK
 * 
 * Displays XP and tier information
 * No XP or tier calculation
 * No reward or multiplier logic
 * No backend or API calls
 * No lifecycle states
 * No mutation or updates
 */

'use client';

import { useState } from 'react';
import {
    Card,
    Badge,
    Button,
    ProgressBar,
    ConnectWalletButton,
    WalletSelectModal,
} from '../../components';
import { useAuth } from '../../states/auth.state';

const mockXpData = {
    totalXP: '0',
    currentTier: 'Bronze',
    currentLevel: 1,
    progressToNextTier: 0,
    xpToNextTier: '0',
};

const tierTable = [
    {
        level: 1,
        name: 'Bronze',
        requiredXP: '0',
        benefits: [
            'Basic participation',
            'Standard referral rewards',
            '1x multiplier',
        ],
        isCurrent: true,
        isUnlocked: true,
    },
    {
        level: 2,
        name: 'Silver',
        requiredXP: '1000',
        benefits: [
            'Priority access',
            'Enhanced referral rewards (1.5x)',
            'Lower minimum contribution',
        ],
        isCurrent: false,
        isUnlocked: false,
    },
    {
        level: 3,
        name: 'Gold',
        requiredXP: '5000',
        benefits: [
            'Exclusive access',
            'Premium referral rewards (2x)',
            'Reduced platform fees',
            'Early bird presale access',
        ],
        isCurrent: false,
        isUnlocked: false,
    },
    {
        level: 4,
        name: 'Platinum',
        requiredXP: '15000',
        benefits: [
            'VIP access',
            'Maximum referral rewards (3x)',
            'Zero platform fees',
            'Guaranteed allocation',
            'Exclusive airdrops',
        ],
        isCurrent: false,
        isUnlocked: false,
    },
    {
        level: 5,
        name: 'Diamond',
        requiredXP: '50000',
        benefits: [
            'Ultimate access',
            'Legendary referral rewards (5x)',
            'Zero platform fees',
            'Guaranteed allocation',
            'Exclusive airdrops',
            'Whitelisted for all presales',
        ],
        isCurrent: false,
        isUnlocked: false,
    },
];

export function XpTierPage() {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { login, logout, authState } = useAuth();

    const handleConnectWallet = () => {
        setIsWalletModalOpen(true);
    };

    if (authState.status === 'guest') {
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">XP & Tier</h1>
                        <p className="text-gray-600">Track your progress and unlock exclusive benefits</p>
                    </div>

                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">Connect your wallet to view your XP & Tier</p>
                        <ConnectWalletButton
                            sessionState={authState.status}
                            onClick={handleConnectWallet}
                        />
                    </div>

                    <WalletSelectModal
                        isOpen={isWalletModalOpen}
                        onClose={() => setIsWalletModalOpen(false)}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">XP & Tier</h1>
                    <p className="text-gray-600">Track your progress and unlock exclusive benefits</p>
                </div>

                {/* XP Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    {/* Total XP Card */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Total XP</p>
                            <p className="text-4xl font-bold text-blue-600 mb-2">
                                {mockXpData.totalXP}
                            </p>
                            <Badge variant="neutral" size="sm">
                                Level {mockXpData.currentLevel}
                            </Badge>
                        </div>
                    </Card>

                    {/* Current Tier Card */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Current Tier</p>
                            <p className="text-4xl font-bold text-purple-600 mb-2">
                                {mockXpData.currentTier}
                            </p>
                            <Badge variant="success" size="sm">
                                Active
                            </Badge>
                        </div>
                    </Card>

                    {/* Progress Card */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Progress to Next Tier</p>
                            <p className="text-4xl font-bold text-green-600 mb-2">
                                {mockXpData.progressToNextTier}%
                            </p>
                            <p className="text-sm text-gray-600">
                                {mockXpData.xpToNextTier} XP needed
                            </p>
                        </div>
                    </Card>
                </div>

                {/* Current Tier Progress */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Tier Progress</h3>

                    <div className="space-y-4">
                        {/* Current Tier Info */}
                        <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                            <div>
                                <p className="font-bold text-purple-900 text-lg">
                                    {mockXpData.currentTier} Tier
                                </p>
                                <p className="text-sm text-purple-700">
                                    Level {mockXpData.currentLevel} • {mockXpData.totalXP} XP
                                </p>
                            </div>
                            <Badge variant="success" size="lg">
                                Current
                            </Badge>
                        </div>

                        {/* Progress Bar */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm text-gray-600">Progress to {tierTable[1]?.name || 'Next Tier'}</p>
                                <p className="text-sm font-semibold text-gray-900">
                                    {mockXpData.progressToNextTier}%
                                </p>
                            </div>
                            <ProgressBar
                                percentage={mockXpData.progressToNextTier}
                                variant="default"
                                showLabel={false}
                            />
                            <p className="text-xs text-gray-500 mt-2">
                                {mockXpData.xpToNextTier} XP required for next tier
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Tier Benefits */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                        Current Tier Benefits
                    </h3>

                    <div className="space-y-3">
                        {tierTable
                            .filter((tier) => tier.isCurrent)
                            .map((tier) =>
                                tier.benefits.map((benefit, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 p-3 bg-green-50 rounded-lg"
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-gray-900">{benefit}</p>
                                    </div>
                                ))
                            )}
                    </div>
                </Card>

                {/* Tier Table */}
                <Card variant="elevated">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Tier Structure</h3>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        Level
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        Tier
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        Required XP
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        Status
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {tierTable.map((tier) => (
                                    <TierRow key={tier.level} tier={tier} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* UI Only Notice */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        <strong>UI ONLY — XP & TIER:</strong> This is a visual demonstration only.
                        No XP calculation, tier progression, or reward logic is implemented.
                        All numbers are placeholders.
                    </p>
                </div>
            </div>
        </div>
    );
}

// UI ONLY — XP & TIER
// Tier row component
function TierRow({ tier }: { tier: typeof tierTable[0] }) {
    const getStatusBadge = () => {
        if (tier.isCurrent) {
            return <Badge variant="success" size="sm">Current</Badge>;
        }
        if (tier.isUnlocked) {
            return <Badge variant="info" size="sm">Unlocked</Badge>;
        }
        return <Badge variant="neutral" size="sm">Locked</Badge>;
    };

    const getTierColor = () => {
        if (tier.isCurrent) {
            return 'bg-purple-50 border-2 border-purple-200';
        }
        if (tier.isUnlocked) {
            return 'bg-blue-50';
        }
        return 'bg-gray-50';
    };

    return (
        <tr className={`border-b border-gray-200 ${getTierColor()}`}>
            <td className="py-4 px-4">
                <p className="font-semibold text-gray-900">{tier.level}</p>
            </td>
            <td className="py-4 px-4">
                <p className="font-semibold text-gray-900">{tier.name}</p>
            </td>
            <td className="py-4 px-4">
                <p className="text-gray-700">{tier.requiredXP} XP</p>
            </td>
            <td className="py-4 px-4">{getStatusBadge()}</td>
            <td className="py-4 px-4">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log('UI ONLY — View tier details:', tier.name)}
                >
                    View Details
                </Button>
            </td>
        </tr>
    );
}
