/**
 * REWARD PREVIEW PAGE
 * UI ONLY — MOCK
 * 
 * Displays reward information and breakdown
 * No reward calculation
 * No claim or distribution logic
 * No backend or API calls
 * No wallet or transaction logic
 * No lifecycle or eligibility computation
 */

'use client';

import { useState } from 'react';
import {
    Card,
    Badge,
    ProgressBar,
    ConnectWalletButton,
    WalletSelectModal,
} from '../../components';
import { useAuth } from '../../states/auth.state';

const mockRewardData = {
    totalRewards: '0',
    claimableRewards: '0',
    claimedRewards: '0',
    pendingRewards: '0',
    eligibilityStatus: 'ineligible',
    nextPayoutDate: null,
};

const rewardBreakdown = [
    {
        category: 'Referral Rewards',
        amount: '0',
        status: 'pending',
        description: 'Rewards from successful referrals',
    },
    {
        category: 'Presale Participation',
        amount: '0',
        status: 'pending',
        description: 'Rewards from presale contributions',
    },
    {
        category: 'Fairlaunch Participation',
        amount: '0',
        status: 'pending',
        description: 'Rewards from fairlaunch contributions',
    },
    {
        category: 'Tier Bonuses',
        amount: '0',
        status: 'pending',
        description: 'Bonus rewards based on tier level',
    },
    {
        category: 'Airdrops',
        amount: '0',
        status: 'pending',
        description: 'Exclusive airdrop rewards',
    },
];

const recentTransactions = [
    {
        id: 'tx-001',
        type: 'claim',
        amount: '0',
        status: 'completed',
        timestamp: '2025-12-24T10:00:00Z',
        description: 'Claimed rewards',
    },
    {
        id: 'tx-002',
        type: 'earn',
        amount: '0',
        status: 'completed',
        timestamp: '2025-12-23T15:30:00Z',
        description: 'Referral reward earned',
    },
];

export function RewardPreviewPage() {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { login, logout, authState } = useAuth();
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reward Preview</h1>
                        <p className="text-gray-600">View your rewards and eligibility status</p>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                        <p className="text-sm text-yellow-800">
                            <strong>Connect Wallet:</strong> Connect your wallet to view your rewards.
                        </p>
                    </div>

                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">Connect wallet to view your rewards</p>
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
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Reward Preview</h1>
                    <p className="text-gray-600">View your rewards and eligibility status</p>
                </div>

                {/* Eligibility Status Card */}
                <Card variant="elevated" className="mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Eligibility Status</h3>
                            <p className="text-sm text-gray-600">
                                {mockRewardData.eligibilityStatus === 'eligible'
                                    ? 'You are eligible to claim rewards'
                                    : 'No rewards available at this time'}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {getEligibilityBadge()}
                            {mockRewardData.nextPayoutDate && (
                                <div className="text-right">
                                    <p className="text-xs text-gray-500">Next Payout</p>
                                    <p className="text-sm font-semibold text-gray-900">
                                        {new Date(mockRewardData.nextPayoutDate).toLocaleDateString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>

                {/* Reward Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    {/* Total Rewards */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Total Rewards</p>
                            <p className="text-3xl font-bold text-blue-600">
                                {mockRewardData.totalRewards}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">Lifetime</p>
                        </div>
                    </Card>

                    {/* Claimable Rewards */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Claimable</p>
                            <p className="text-3xl font-bold text-green-600">
                                {mockRewardData.claimableRewards}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">Available</p>
                        </div>
                    </Card>

                    {/* Claimed Rewards */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Claimed</p>
                            <p className="text-3xl font-bold text-purple-600">
                                {mockRewardData.claimedRewards}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">Withdrawn</p>
                        </div>
                    </Card>

                    {/* Pending Rewards */}
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Pending</p>
                            <p className="text-3xl font-bold text-yellow-600">
                                {mockRewardData.pendingRewards}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">Processing</p>
                        </div>
                    </Card>
                </div>

                {/* Reward Breakdown */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Reward Breakdown</h3>

                    <div className="space-y-4">
                        {rewardBreakdown.map((item, index) => (
                            <RewardBreakdownItem key={index} item={item} />
                        ))}
                    </div>
                </Card>

                {/* Claim Progress */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Claim Progress</h3>

                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm text-gray-600">Claimed vs Total</p>
                                <p className="text-sm font-semibold text-gray-900">
                                    {mockRewardData.claimedRewards} / {mockRewardData.totalRewards}
                                </p>
                            </div>
                            <ProgressBar
                                percentage={
                                    parseFloat(mockRewardData.totalRewards) > 0
                                        ? (parseFloat(mockRewardData.claimedRewards) /
                                            parseFloat(mockRewardData.totalRewards)) * 100
                                        : 0
                                }
                                variant="default"
                                showLabel={false}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                            <div>
                                <p className="text-xs text-gray-500">Last Claim Date</p>
                                <p className="font-semibold text-gray-900">Never</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Total Claims</p>
                                <p className="font-semibold text-gray-900">0</p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Recent Transactions */}
                <Card variant="elevated">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
                        <Badge variant="info" size="sm">
                            {recentTransactions.length} transactions
                        </Badge>
                    </div>

                    {recentTransactions.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No transactions yet</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {recentTransactions.map((tx) => (
                                <TransactionCard key={tx.id} transaction={tx} />
                            ))}
                        </div>
                    )}
                </Card>

                {/* UI Only Notice */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        <strong>UI ONLY — REWARD PREVIEW:</strong> This is a visual demonstration only.
                        No reward calculation, claim logic, or distribution is implemented.
                        All numbers are placeholders.
                    </p>
                </div>
            </div>
        </div>
    );
}

// UI ONLY — REWARD PREVIEW
// Reward breakdown item component
function RewardBreakdownItem({ item }: { item: typeof rewardBreakdown[0] }) {
    const getStatusBadge = () => {
        if (item.status === 'available') {
            return <Badge variant="success" size="sm">Available</Badge>;
        }
        if (item.status === 'pending') {
            return <Badge variant="warning" size="sm">Pending</Badge>;
        }
        if (item.status === 'claimed') {
            return <Badge variant="neutral" size="sm">Claimed</Badge>;
        }
        return <Badge variant="neutral" size="sm">{item.status}</Badge>;
    };

    return (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{item.category}</p>
                    {getStatusBadge()}
                </div>
                <p className="text-sm text-gray-600">{item.description}</p>
            </div>

            <div className="text-right">
                <p className="font-bold text-gray-900 text-lg">{item.amount}</p>
                <p className="text-xs text-gray-500">Tokens</p>
            </div>
        </div>
    );
}

// UI ONLY — REWARD PREVIEW
// Transaction card component
function TransactionCard({ transaction }: { transaction: typeof recentTransactions[0] }) {
    const getTypeBadge = () => {
        if (transaction.type === 'claim') {
            return <Badge variant="danger" size="sm">Claim</Badge>;
        }
        if (transaction.type === 'earn') {
            return <Badge variant="success" size="sm">Earned</Badge>;
        }
        return <Badge variant="neutral" size="sm">{transaction.type}</Badge>;
    };

    return (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{transaction.description}</p>
                    {getTypeBadge()}
                </div>
                <p className="text-sm text-gray-600">
                    {new Date(transaction.timestamp).toLocaleString()}
                </p>
            </div>

            <div className="text-right">
                <p className="font-bold text-gray-900 text-lg">{transaction.amount}</p>
                <p className="text-xs text-gray-500">Tokens</p>
            </div>
        </div>
    );
}
