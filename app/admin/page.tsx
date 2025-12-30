// ADMIN - Dashboard Page
'use client';

import { useState, useEffect } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { StatsCard } from '@/ui/components/admin/StatsCard';
import { getDashboardOverview, DashboardOverview } from '@/ui/lib/api/admin';
import Link from 'next/link';

export default function AdminDashboardPage() {
    const [overview, setOverview] = useState<DashboardOverview | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadOverview();
    }, []);

    const loadOverview = async () => {
        try {
            setLoading(true);
            const data = await getDashboardOverview();
            setOverview(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

                {loading && (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading dashboard...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-red-600">{error}</p>
                    </div>
                )}

                {overview && (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <StatsCard
                                title="Draft Presales"
                                value={overview.presales.draft}
                                icon="📝"
                                color="blue"
                            />
                            <StatsCard
                                title="Submitted Presales"
                                value={overview.presales.submitted}
                                icon="📋"
                                color="orange"
                            />
                            <StatsCard
                                title="Active Presales"
                                value={overview.presales.active}
                                icon="🚀"
                                color="green"
                            />
                            <StatsCard
                                title="Total Users"
                                value={overview.users.total}
                                icon="👥"
                                color="purple"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <StatsCard
                                title="Verified Buyers"
                                value={overview.users.buyers}
                                icon="✓"
                                color="green"
                            />
                            <StatsCard
                                title="Pending Rewards"
                                value={overview.rewards.pending}
                                icon="🎁"
                                color="orange"
                            />
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Link
                                    href="/admin/kyc"
                                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                >
                                    <span className="text-2xl">👤</span>
                                    <div>
                                        <p className="font-medium text-gray-900">Review KYC</p>
                                        <p className="text-sm text-gray-600">Approve or reject submissions</p>
                                    </div>
                                </Link>

                                <Link
                                    href="/admin/presales"
                                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                >
                                    <span className="text-2xl">🚀</span>
                                    <div>
                                        <p className="font-medium text-gray-900">Review Presales</p>
                                        <p className="text-sm text-gray-600">Approve presale launches</p>
                                    </div>
                                </Link>

                                <Link
                                    href="/admin/emergency"
                                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors"
                                >
                                    <span className="text-2xl">🚨</span>
                                    <div>
                                        <p className="font-medium text-gray-900">Emergency Controls</p>
                                        <p className="text-sm text-gray-600">System-wide controls</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
}
