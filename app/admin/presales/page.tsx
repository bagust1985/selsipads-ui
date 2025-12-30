// ADMIN - Presale Review Page
'use client';

import { useState, useEffect } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { listPresales, reviewPresale, PresaleItem } from '@/ui/lib/api/admin';
import { Button } from '@/ui/components/Button';
import { Modal } from '@/ui/components/Modal';

export default function AdminPresalesPage() {
    const [presales, setPresales] = useState<PresaleItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('submitted');
    const [selectedPresale, setSelectedPresale] = useState<PresaleItem | null>(null);
    const [reviewNote, setReviewNote] = useState('');
    const [reviewing, setReviewing] = useState(false);

    useEffect(() => {
        loadPresales();
    }, [filter]);

    const loadPresales = async () => {
        try {
            setLoading(true);
            const data = await listPresales(filter);
            setPresales(data);
        } catch (err) {
            console.error('Failed to load presales:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (action: 'approve' | 'reject') => {
        if (!selectedPresale) return;

        try {
            setReviewing(true);
            await reviewPresale(selectedPresale.id, { action, note: reviewNote });
            setSelectedPresale(null);
            setReviewNote('');
            loadPresales();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setReviewing(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            draft: 'bg-gray-100 text-gray-800',
            submitted: 'bg-yellow-100 text-yellow-800',
            ready_to_launch: 'bg-green-100 text-green-800',
            active: 'bg-blue-100 text-blue-800',
            rejected: 'bg-red-100 text-red-800',
        };
        return styles[status as keyof typeof styles] || styles.draft;
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Presale Review</h1>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Status</option>
                        <option value="submitted">Submitted</option>
                        <option value="ready_to_launch">Ready to Launch</option>
                        <option value="active">Active</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading presales...</p>
                    </div>
                ) : presales.length === 0 ? (
                    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                        <p className="text-gray-600">No presales found</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Title
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Token Address
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Created
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {presales.map((presale) => (
                                    <tr key={presale.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {presale.title || 'Untitled'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 font-mono">
                                                {presale.tokenAddress ? presale.tokenAddress.slice(0, 10) + '...' : '-'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(presale.status)}`}>
                                                {presale.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(presale.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setSelectedPresale(presale)}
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
                    isOpen={!!selectedPresale}
                    onClose={() => setSelectedPresale(null)}
                    title="Review Presale"
                >
                    {selectedPresale && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <p className="text-gray-900">{selectedPresale.title || 'Untitled'}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Token Address</label>
                                <p className="text-gray-900 font-mono text-sm">{selectedPresale.tokenAddress || '-'}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedPresale.status)}`}>
                                    {selectedPresale.status}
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
                                    disabled={reviewing || selectedPresale.status !== 'submitted'}
                                    className="flex-1"
                                >
                                    {reviewing ? 'Processing...' : 'Approve'}
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() => handleReview('reject')}
                                    disabled={reviewing || selectedPresale.status !== 'submitted'}
                                    className="flex-1"
                                >
                                    Reject
                                </Button>
                            </div>

                            {selectedPresale.status !== 'submitted' && (
                                <p className="text-sm text-gray-600 text-center">
                                    Can only review presale in "submitted" status
                                </p>
                            )}
                        </div>
                    )}
                </Modal>
            </div>
        </AdminLayout>
    );
}
