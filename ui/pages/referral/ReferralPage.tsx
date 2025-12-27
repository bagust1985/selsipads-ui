/**
 * REFERRAL PAGE
 * UI ONLY — MOCK
 * 
 * Displays referral information and stats
 * No API calls, no backend assumptions
 * No referral reward or XP calculation
 * No claim or eligibility logic
 */

'use client';

import { useState } from 'react';
import {
    Card,
    Badge,
    Button,
    ConnectWalletButton,
    WalletSelectModal,
} from '../../components';
import { useAuth } from '../../states/auth.state';

const mockReferralData = {
    referralCode: 'SELSIPADS2025',
    referralLink: 'https://selsipads.io?ref=SELSIPADS2025',
    stats: {
        totalReferrals: 12,
        activeReferrals: 8,
        pendingRewards: '0',
        claimedRewards: '0',
    },
    referredUsers: [
        {
            id: 'ref-001',
            walletAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
            joinedAt: '2025-12-20T10:00:00Z',
            status: 'active',
        },
        {
            id: 'ref-002',
            walletAddress: '0x9876543210fedcba9876543210fedcba98765432',
            joinedAt: '2025-12-21T14:30:00Z',
            status: 'active',
        },
        {
            id: 'ref-003',
            walletAddress: 'SoLabc123def456ghi789jkl012mno345pqr678',
            joinedAt: '2025-12-22T09:15:00Z',
            status: 'pending',
        },
        {
            id: 'ref-004',
            walletAddress: '0x1111222233334444555566667777888899990000',
            joinedAt: '2025-12-23T16:45:00Z',
            status: 'active',
        },
        {
            id: 'ref-005',
            walletAddress: '0xdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef',
            joinedAt: '2025-12-24T11:20:00Z',
            status: 'pending',
        },
    ],
};

export function ReferralPage() {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { login, logout, authState } = useAuth();
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Referral Program</h1>
                        <p className="text-gray-600">Earn rewards by referring new users to the platform</p>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                        <p className="text-sm text-yellow-800">
                            <strong>Connect Wallet:</strong> Connect your wallet to view your referral program.
                        </p>
                    </div>

                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">Connect wallet to view referral stats</p>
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
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Referral Program</h1>
                    <p className="text-gray-600">Earn rewards by referring new users to the platform</p>
                </div>

                {/* Referral Info Card */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Your Referral Link</h3>

                    <div className="space-y-4">
                        {/* Referral Code */}
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Referral Code</p>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                                <p className="font-mono font-semibold text-gray-900 flex-1">
                                    {mockReferralData.referralCode}
                                </p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => console.log('UI ONLY — Copy referral code')}
                                >
                                    Copy Code
                                </Button>
                            </div>
                        </div>

                        {/* Referral Link */}
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Referral Link</p>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                                <p className="font-mono text-sm text-gray-900 flex-1 truncate">
                                    {mockReferralData.referralLink}
                                </p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => console.log('UI ONLY — Copy referral link')}
                                >
                                    Copy Link
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Referral Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-blue-600">
                                {mockReferralData.stats.totalReferrals}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Total Referrals</p>
                        </div>
                    </Card>

                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-green-600">
                                {mockReferralData.stats.activeReferrals}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Active Referrals</p>
                        </div>
                    </Card>

                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-purple-600">
                                {mockReferralData.stats.pendingRewards}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Pending Rewards</p>
                        </div>
                    </Card>

                    <Card variant="elevated">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-gray-600">
                                {mockReferralData.stats.claimedRewards}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Claimed Rewards</p>
                        </div>
                    </Card>
                </div>

                {/* Referred Users List */}
                <Card variant="elevated">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Referred Users</h3>
                        <Badge variant="info" size="sm">
                            {mockReferralData.referredUsers.length} users
                        </Badge>
                    </div>

                    {mockReferralData.referredUsers.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No referred users yet</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {mockReferralData.referredUsers.map((user) => (
                                <ReferralUserCard key={user.id} user={user} />
                            ))}
                        </div>
                    )}
                </Card>

                {/* UI Only Notice */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        <strong>UI ONLY — REFERRAL:</strong> This is a visual demonstration only.
                        No backend integration, reward calculation, or claim logic is implemented.
                    </p>
                </div>
            </div>
        </div>
    );
}

// UI ONLY — REFERRAL
// Referred user card component
function ReferralUserCard({ user }: { user: typeof mockReferralData.referredUsers[0] }) {
    // UI ONLY — REFERRAL
    // Format wallet address for display
    const formatAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    // UI ONLY — REFERRAL
    // Helper to get status badge variant
    const getStatusBadge = (status: string) => {
        if (status === 'active') {
            return <Badge variant="success" size="sm">Active</Badge>;
        }
        if (status === 'pending') {
            return <Badge variant="warning" size="sm">Pending</Badge>;
        }
        return <Badge variant="neutral" size="sm">{status}</Badge>;
    };

    return (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
                <p className="font-mono font-semibold text-gray-900 mb-1">
                    {formatAddress(user.walletAddress)}
                </p>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                    <p>
                        Joined: {new Date(user.joinedAt).toLocaleDateString()}
                    </p>
                    {getStatusBadge(user.status)}
                </div>
            </div>

            <Button
                variant="outline"
                size="sm"
                onClick={() => console.log('UI ONLY — Share user referral')}
            >
                Share
            </Button>
        </div>
    );
}
