'use client';

import { PublicLayout } from '@/ui/layouts/PublicLayout';
import { useAuth } from '@/ui/states/auth.state';

export default function ProfilePage() {
    const { authState } = useAuth();

    return (
        <PublicLayout>
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>

                {authState.status === 'authenticated' && authState.user ? (
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                {authState.user.wallet.address.slice(2, 4).toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {authState.user.username || 'Anonymous User'}
                                </h2>
                                <p className="text-gray-500 font-mono text-sm">
                                    {authState.user.wallet.address.slice(0, 8)}...{authState.user.wallet.address.slice(-6)}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 rounded-lg p-6 text-center">
                                <p className="text-3xl font-bold text-blue-600">{authState.user.stats?.totalXP || 0}</p>
                                <p className="text-sm text-gray-600">Total XP</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 text-center">
                                <p className="text-3xl font-bold text-green-600">{authState.user.stats?.presalesJoined || 0}</p>
                                <p className="text-sm text-gray-600">Presales Joined</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 text-center">
                                <p className="text-3xl font-bold text-purple-600">{authState.user.stats?.referrals || 0}</p>
                                <p className="text-sm text-gray-600">Referrals</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 rounded-xl p-12 text-center">
                        <p className="text-gray-500 text-lg">Please connect your wallet to view profile</p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
