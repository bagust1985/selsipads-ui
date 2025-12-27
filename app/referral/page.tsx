'use client';

import { PublicLayout } from '@/ui/layouts/PublicLayout';
import { useAuth } from '@/ui/states/auth.state';

export default function ReferralPage() {
    const { authState } = useAuth();

    return (
        <PublicLayout>
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Referral Program</h1>

                {authState.status === 'authenticated' ? (
                    <div className="space-y-8">
                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
                            <h2 className="text-xl font-semibold mb-4">Your Referral Link</h2>
                            <div className="bg-white/20 rounded-lg p-4 font-mono text-sm break-all">
                                https://selsipads.io/ref/{authState.user?.id?.slice(0, 8) || 'xxxxx'}
                            </div>
                            <button className="mt-4 bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                Copy Link
                            </button>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-lg font-semibold mb-6">Referral Stats</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-purple-600">{authState.user?.stats?.referrals || 0}</p>
                                    <p className="text-sm text-gray-600">Total Referrals</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-green-600">0</p>
                                    <p className="text-sm text-gray-600">XP Earned</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-blue-600">$0</p>
                                    <p className="text-sm text-gray-600">Rewards Pending</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 rounded-xl p-12 text-center">
                        <p className="text-gray-500 text-lg">Please connect your wallet to access referral program</p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
