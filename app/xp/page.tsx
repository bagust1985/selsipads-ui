'use client';

import { PublicLayout } from '@/ui/layouts/PublicLayout';
import { useAuth } from '@/ui/states/auth.state';

export default function XPPage() {
    const { authState } = useAuth();

    const xpTiers = [
        { name: 'Bronze', minXP: 0, multiplier: 1.0, color: 'bg-orange-100 text-orange-800' },
        { name: 'Silver', minXP: 1000, multiplier: 1.2, color: 'bg-gray-100 text-gray-800' },
        { name: 'Gold', minXP: 5000, multiplier: 1.5, color: 'bg-yellow-100 text-yellow-800' },
        { name: 'Platinum', minXP: 20000, multiplier: 2.0, color: 'bg-purple-100 text-purple-800' },
    ];

    const currentXP = authState.user?.stats?.totalXP || 0;
    const currentTier = xpTiers.filter(t => currentXP >= t.minXP).pop() || xpTiers[0];

    return (
        <PublicLayout>
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">XP & Tier System</h1>

                {authState.status === 'authenticated' ? (
                    <div className="space-y-8">
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-sm text-gray-600">Current Tier</p>
                                    <span className={`inline-block px-4 py-2 rounded-full text-lg font-semibold ${currentTier.color}`}>
                                        {currentTier.name}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-600">Total XP</p>
                                    <p className="text-4xl font-bold text-blue-600">{currentXP.toLocaleString()}</p>
                                </div>
                            </div>
                            <p className="text-gray-600">
                                Multiplier: <span className="font-semibold text-green-600">{currentTier.multiplier}x</span>
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-lg font-semibold mb-6">All Tiers</h3>
                            <div className="space-y-4">
                                {xpTiers.map((tier) => (
                                    <div key={tier.name} className={`flex items-center justify-between p-4 rounded-lg ${currentXP >= tier.minXP ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                                        <div className="flex items-center gap-4">
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tier.color}`}>
                                                {tier.name}
                                            </span>
                                            <span className="text-gray-600">{tier.minXP.toLocaleString()}+ XP</span>
                                        </div>
                                        <span className="font-semibold">{tier.multiplier}x</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 rounded-xl p-12 text-center">
                        <p className="text-gray-500 text-lg">Please connect your wallet to view XP</p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
