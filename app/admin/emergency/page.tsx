// ADMIN - Emergency Controls Page
'use client';

import { useState, useEffect } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { getEmergencyLockStatus, setEmergencyLock } from '@/ui/lib/api/admin';
import { Button } from '@/ui/components/Button';

export default function AdminEmergencyPage() {
    const [lockEnabled, setLockEnabled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        loadStatus();
    }, []);

    const loadStatus = async () => {
        try {
            setLoading(true);
            const status = await getEmergencyLockStatus();
            setLockEnabled(status.enabled);
        } catch (err) {
            console.error('Failed to load emergency lock status:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggle = async () => {
        try {
            setUpdating(true);
            await setEmergencyLock(!lockEnabled);
            setLockEnabled(!lockEnabled);
        } catch (err: any) {
            alert(err.message);
        } finally {
            setUpdating(false);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-4xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Emergency Controls</h1>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading...</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Emergency Lock */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                                        🚨 Global Emergency Lock
                                    </h2>
                                    <p className="text-gray-600 mb-4">
                                        When enabled, this will disable:
                                    </p>
                                    <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                                        <li>New presale creation</li>
                                        <li>Presale activation</li>
                                        <li>Reward claims</li>
                                    </ul>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-medium text-gray-700">Status:</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${lockEnabled
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-green-100 text-green-800'
                                            }`}>
                                            {lockEnabled ? '🔒 LOCKED' : '✓ Normal Operation'}
                                        </span>
                                    </div>
                                </div>
                                <Button
                                    variant={lockEnabled ? 'primary' : 'danger'}
                                    onClick={handleToggle}
                                    disabled={updating}
                                    className="ml-4"
                                >
                                    {updating ? 'Updating...' : lockEnabled ? 'Disable Lock' : 'Enable Lock'}
                                </Button>
                            </div>
                        </div>

                        {/* Warning */}
                        {lockEnabled && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">⚠️</span>
                                    <div>
                                        <h3 className="font-bold text-red-900 mb-1">Emergency Lock Active</h3>
                                        <p className="text-red-700 text-sm">
                                            System is currently in emergency mode. Users cannot create or activate presales, and reward claims are disabled.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Info */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">ℹ️</span>
                                <div>
                                    <h3 className="font-bold text-blue-900 mb-1">About Emergency Controls</h3>
                                    <p className="text-blue-700 text-sm">
                                        Emergency controls are designed for critical situations. All actions are logged and auditable. Use with caution.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
