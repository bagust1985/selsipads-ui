// ADMIN - KYC Management Page
'use client';

import { useState, useEffect } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { listKYC, reviewKYC, KYCSubmission } from '@/ui/lib/api/admin';
import { Button } from '@/ui/components/Button';
import { Modal } from '@/ui/components/Modal';

export default function AdminKYCPage() {
    const [kycs, setKycs] = useState<KYCSubmission[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('under_review');
    const [selectedKYC, setSelectedKYC] = useState<KYCSubmission | null>(null);
    const [reviewNote, setReviewNote] = useState('');
    const [reviewing, setReviewing] = useState(false);

    useEffect(() => {
        loadKYCs();
    }, [filter]);

    const loadKYCs = async () => {
        try {
            setLoading(true);
            const data = await listKYC(filter);
            setKycs(data);
        } catch (err) {
            console.error('Failed to load KYCs:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (action: 'approve' | 'reject') => {
        if (!selectedKYC) return;

        try {
            setReviewing(true);
            await reviewKYC(selectedKYC.id, { action, note: reviewNote });
            setSelectedKYC(null);
            setReviewNote('');
            loadKYCs();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setReviewing(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            under_review: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            not_submitted: 'bg-gray-100 text-gray-800',
        };
        return styles[status as keyof typeof styles] || styles.not_submitted;
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">KYC Management</h1>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Status</option>
                        <option value="under_review">Under Review</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading KYC submissions...</p>
                    </div>
                ) : kycs.length === 0 ? (
                    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                        <p className="text-gray-600">No KYC submissions found</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Full Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Submitted
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {kycs.map((kyc) => (
                                    <tr key={kyc.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {kyc.user.username || kyc.user.walletAddress.slice(0, 8) + '...'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{kyc.fullName || '-'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(kyc.status)}`}>
                                                {kyc.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {kyc.submittedAt ? new Date(kyc.submittedAt).toLocaleDateString() : '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setSelectedKYC(kyc)}
                                            >
                                                Review
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Review Modal */}
                <Modal
                    isOpen={!!selectedKYC}
                    onClose={() => setSelectedKYC(null)}
                    title="Review KYC Submission"
                >
                    {selectedKYC && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">User</label>
                                <p className="text-gray-900">{selectedKYC.user.username || selectedKYC.user.walletAddress}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <p className="text-gray-900">{selectedKYC.fullName || '-'}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedKYC.status)}`}>
                                    {selectedKYC.status}
                                </span>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Review Note</label>
                                <textarea
                                    value={reviewNote}
                                    onChange={(e) => setReviewNote(e.target.value)}
                                    placeholder="Optional note..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={3}
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    variant="primary"
                                    onClick={() => handleReview('approve')}
                                    disabled={reviewing || selectedKYC.status !== 'under_review'}
                                    className="flex-1"
                                >
                                    {reviewing ? 'Processing...' : 'Approve'}
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() => handleReview('reject')}
                                    disabled={reviewing || selectedKYC.status !== 'under_review'}
                                    className="flex-1"
                                >
                                    Reject
                                </Button>
                            </div>

                            {selectedKYC.status !== 'under_review' && (
                                <p className="text-sm text-gray-600 text-center">
                                    Can only review KYC in "under_review" status
                                </p>
                            )}
                        </div>
                    )}
                </Modal>
            </div>
        </AdminLayout>
    );
}
