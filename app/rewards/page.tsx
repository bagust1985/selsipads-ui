'use client';

import { PublicLayout } from '@/ui/layouts/PublicLayout';
import { useAuth } from '@/ui/states/auth.state';

export default function RewardsPage() {
    const { authState } = useAuth();

    const mockRewards = [
        { id: '1', source: 'Referral Bonus', amount: 50, status: 'pending' },
        { id: '2', source: 'Presale Participation', amount: 100, status: 'pending' },
        { id: '3', source: 'First Connect Bonus', amount: 25, status: 'claimed' },
    ];

    return (
        <PublicLayout>
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Rewards</h1>

                {authState.status === 'authenticated' ? (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-8 text-white">
                                <p className="text-sm opacity-80">Available to Claim</p>
                                <p className="text-4xl font-bold mt-2">$150</p>
                            </div>
                            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-8 text-white">
                                <p className="text-sm opacity-80">Total Earned</p>
                                <p className="text-4xl font-bold mt-2">$175</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-lg font-semibold mb-6">Reward History</h3>
                            <div className="space-y-4">
                                {mockRewards.map((reward) => (
                                    <div key={reward.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">{reward.source}</p>
                                            <p className="text-sm text-gray-500">${reward.amount}</p>
                                        </div>
                                        {reward.status === 'pending' ? (
                                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                                                Claim
                                            </button>
                                        ) : (
                                            <span className="text-green-600 font-semibold text-sm">Claimed</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 rounded-xl p-12 text-center">
                        <p className="text-gray-500 text-lg">Please connect your wallet to view rewards</p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
