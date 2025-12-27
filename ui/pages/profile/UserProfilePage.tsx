/**
 * USER PROFILE PAGE
 * UI ONLY — MOCK
 * 
 * Displays user profile information from mock data
 * No API calls, no backend assumptions
 * No auth or permission logic
 */

'use client';

import { useState } from 'react';
import {
    Card,
    Badge,
    ConnectWalletButton,
    WalletSelectModal,
} from '../../components';
import { useAuth } from '../../states/auth.state';
import userMockData from '../../mocks/user.mock.json';

// UI ONLY — MOCK
// Mock data is the source of truth
const mockUsers = userMockData as Array<{
    id: string;
    walletAddress: string | null;
    walletType: 'evm' | 'solana' | null;
    sessionState: SessionStateStore['state'];
    connectedAt: string | null;
    participations: Array<{
        projectId: string;
        projectType: 'presale' | 'fairlaunch';
        contributed: string;
        claimable: string;
        claimed: string;
    }>;
    totalContributed: string;
    totalClaimable: string;
    totalClaimed: string;
    createdAt: string;
    lastActive: string;
    restrictionReason?: string;
}>;

export function UserProfilePage() {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { login, logout, authState } = useAuth();
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">User Profile</h1>
                        <p className="text-gray-600">View your profile information and activity</p>
                    </div>

                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">Connect your wallet to view your profile</p>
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
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">User Profile</h1>
                    <p className="text-gray-600">View your profile information and activity</p>
                </div>

                {/* Profile Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* User Identity Card */}
                    <Card variant="elevated" className="lg:col-span-2">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">User Profile</h2>
                                <p className="text-sm text-gray-500">Member since {new Date(currentUser.createdAt).toLocaleDateString()}</p>
                            </div>
                            <Badge variant={getSessionBadgeVariant(currentUser.sessionState)} size="md">
                                {getSessionStatusLabel(currentUser.sessionState)}
                            </Badge>
                        </div>

                        {/* Wallet Info */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Wallet Address</p>
                                <div className="flex items-center gap-2">
                                    <p className="font-mono font-semibold text-gray-900">
                                        {currentUser.walletAddress ? formatAddress(currentUser.walletAddress) : 'Not Connected'}
                                    </p>
                                    {currentUser.walletAddress && (
                                        <Badge variant="neutral" size="sm">
                                            {currentUser.walletType?.toUpperCase() || 'N/A'}
                                        </Badge>
                                    )}
                                </div>
                            </div>

                            {currentUser.sessionState === 'restricted' && currentUser.restrictionReason && (
                                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                    <p className="text-sm text-red-800">
                                        <strong>Restricted:</strong> {currentUser.restrictionReason}
                                    </p>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                <div>
                                    <p className="text-sm text-gray-500">Connected</p>
                                    <p className="font-semibold">
                                        {currentUser.connectedAt
                                            ? new Date(currentUser.connectedAt).toLocaleString()
                                            : 'Never'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Last Active</p>
                                    <p className="font-semibold">
                                        {new Date(currentUser.lastActive).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Tier & XP Card */}
                    <Card variant="elevated">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Tier & XP</h3>
                        
                        {/* UI ONLY — PROFILE */}
                        {/* Tier and XP data not available in mock - showing placeholder */}
                        <div className="space-y-4">
                            <div className="p-4 bg-gray-50 rounded-lg text-center">
                                <p className="text-xs text-gray-500 mb-1">Current Tier</p>
                                <p className="text-2xl font-bold text-gray-400">N/A</p>
                                <p className="text-xs text-gray-400 mt-1">(Data not available)</p>
                            </div>

                            <div className="p-4 bg-gray-50 rounded-lg text-center">
                                <p className="text-xs text-gray-500 mb-1">Total XP</p>
                                <p className="text-2xl font-bold text-gray-400">0</p>
                                <p className="text-xs text-gray-400 mt-1">(Data not available)</p>
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <p className="text-xs text-gray-400 text-center">
                                    Tier and XP features coming soon
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Activity Summary */}
                <Card variant="elevated" className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Summary</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <p className="text-3xl font-bold text-blue-600">{currentUser.participations.length}</p>
                            <p className="text-sm text-gray-600 mt-1">Participations</p>
                        </div>

                        <div className="text-center p-4 bg-green-50 rounded-lg">
                            <p className="text-3xl font-bold text-green-600">{currentUser.totalContributed}</p>
                            <p className="text-sm text-gray-600 mt-1">Total Contributed</p>
                        </div>

                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <p className="text-3xl font-bold text-purple-600">{currentUser.totalClaimable}</p>
                            <p className="text-sm text-gray-600 mt-1">Claimable Tokens</p>
                        </div>

                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-3xl font-bold text-gray-600">{currentUser.totalClaimed}</p>
                            <p className="text-sm text-gray-600 mt-1">Claimed Tokens</p>
                        </div>
                    </div>
                </Card>

                {/* Participation History */}
                <Card variant="elevated">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Participation History</h3>
                    
                    {currentUser.participations.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No participation history</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {currentUser.participations.map((participation, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                                >
                                    <div>
                                        <p className="font-semibold text-gray-900">{participation.projectId}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge variant="info" size="sm">
                                                {participation.projectType.toUpperCase()}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">
                                            {participation.contributed} contributed
                                        </p>
                                        <div className="text-sm text-gray-600">
                                            Claimable: {participation.claimable} | Claimed: {participation.claimed}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* UI Only Notice */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        <strong>UI ONLY — MOCK:</strong> This is a visual demonstration only. 
                        No backend integration or authentication logic is implemented.
                    </p>
                </div>
            </div>
        </div>
    );
}

// UI ONLY — PROFILE
// Helper function to get badge variant based on session state
function getSessionBadgeVariant(sessionState: SessionStateStore['state']): 'success' | 'info' | 'warning' | 'danger' | 'neutral' {
    switch (sessionState) {
        case 'authenticated':
            return 'success';
        case 'wallet_connected':
            return 'info';
        case 'guest':
            return 'neutral';
        case 'restricted':
        case 'banned':
            return 'danger';
        default:
            return 'neutral';
    }
}

// UI ONLY — PROFILE
// Helper function to get session state label
function getSessionStatusLabel(sessionState: SessionStateStore['state']): string {
    const labels: Record<SessionStateStore['state'], string> = {
        'authenticated': 'Authenticated',
        'wallet_connected': 'Connected',
        'guest': 'Guest',
        'restricted': 'Restricted',
        'banned': 'Banned',
    };
    return labels[sessionState] || sessionState;
}
