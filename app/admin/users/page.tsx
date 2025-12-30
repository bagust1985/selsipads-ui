// ADMIN - User Inspection Page
'use client';

import { useState } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { inspectUser, UserInspection } from '@/ui/lib/api/admin';
import { Button } from '@/ui/components/Button';

export default function AdminUsersPage() {
    const [userId, setUserId] = useState('');
    const [user, setUser] = useState<UserInspection | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInspect = async () => {
        if (!userId.trim()) return;

        try {
            setLoading(true);
            setError(null);
            const data = await inspectUser(userId.trim());
            setUser(data);
        } catch (err: any) {
            setError(err.message);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-4xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">User Inspection</h1>

                {/* Search */}
                <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        User ID or Wallet Address
                    </label>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="Enter user ID or wallet address..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            onKeyPress={(e) => e.key === 'Enter' && handleInspect()}
                        />
                        <Button
                            variant="primary"
                            onClick={handleInspect}
                            disabled={loading || !userId.trim()}
                        >
                            {loading ? 'Loading...' : 'Inspect'}
                        </Button>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-red-600">{error}</p>
                    </div>
                )}

                {/* User Details */}
                {user && (
                    <div className="space-y-6">
                        {/* Basic Info */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">User Information</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">User ID</label>
                                    <p className="text-gray-900 font-mono text-sm">{user.user.id}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Username</label>
                                    <p className="text-gray-900">{user.user.username || '-'}</p>
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Wallet Address</label>
                                    <p className="text-gray-900 font-mono text-sm">{user.user.walletAddress}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Created At</label>
                                    <p className="text-gray-900">{new Date(user.user.createdAt).toLocaleString()}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">KYC Status</label>
                                    <p className="text-gray-900">{user.kyc?.status || 'Not submitted'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <p className="text-sm text-gray-600 mb-1">Presales Created</p>
                                <p className="text-2xl font-bold text-gray-900">{user.presales.created}</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <p className="text-sm text-gray-600 mb-1">Presales Joined</p>
                                <p className="text-2xl font-bold text-gray-900">{user.presales.joined}</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <p className="text-sm text-gray-600 mb-1">Referrals</p>
                                <p className="text-2xl font-bold text-gray-900">{user.referrals}</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <p className="text-sm text-gray-600 mb-1">Total XP</p>
                                <p className="text-2xl font-bold text-gray-900">{user.xp}</p>
                            </div>
                        </div>

                        {/* Note */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-blue-700 text-sm">
                                ℹ️ This is read-only user inspection. No user data can be modified from admin panel.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
