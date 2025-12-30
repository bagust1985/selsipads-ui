// PRESALE DETAIL PAGE (CREATOR VIEW)
// View presale details with status-based UI

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { PresaleStatusBanner } from '@/ui/pages/presale/components/PresaleStatusBanner';
import { getPresaleDetail, type PresaleResponse } from '@/ui/lib/api/presale';

export default function PresaleDetailPage() {
    const params = useParams();
    const presaleId = params.id as string;
    const [presale, setPresale] = useState<PresaleResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPresale();
    }, [presaleId]);

    const loadPresale = async () => {
        try {
            const data = await getPresaleDetail(presaleId);
            setPresale(data);
        } catch (error: any) {
            console.error('Failed to load presale:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading presale...</p>
                </div>
            </div>
        );
    }

    if (!presale) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600">Presale not found</p>
                </div>
            </div>
        );
    }

    const isReadOnly = presale.status !== 'draft';

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{presale.title || 'Presale'}</h1>
                    <p className="text-gray-600">Presale ID: {presale.id}</p>
                </div>

                {/* Status Banner */}
                <PresaleStatusBanner status={presale.status as any} />

                {/* Read-only Notice */}
                {isReadOnly && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-yellow-800">
                            <strong>Read-only mode:</strong> This presale has been submitted and cannot be edited.
                        </p>
                    </div>
                )}

                {/* Token Info */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Token Information</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Chain</p>
                            <p className="font-medium">{presale.chain || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Token Address</p>
                            <p className="font-medium font-mono text-xs break-all">{presale.tokenAddress || 'N/A'}</p>
                        </div>
                        {presale.tokenMetadata && (
                            <>
                                <div>
                                    <p className="text-sm text-gray-600">Name</p>
                                    <p className="font-medium">{presale.tokenMetadata.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Symbol</p>
                                    <p className="font-medium">{presale.tokenMetadata.symbol}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Decimals</p>
                                    <p className="font-medium">{presale.tokenMetadata.decimals}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Total Supply</p>
                                    <p className="font-medium font-mono text-sm">{presale.tokenMetadata.totalSupply}</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Sale Parameters */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Sale Parameters</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Tokens for Sale</p>
                            <p className="font-medium">{presale.tokensForSale || 'Not set'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Soft Cap</p>
                            <p className="font-medium">{presale.softCap || 'Not set'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Hard Cap</p>
                            <p className="font-medium">{presale.hardCap || 'Not set'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Min Buy</p>
                            <p className="font-medium">{presale.minBuy || 'Not set'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Max Buy</p>
                            <p className="font-medium">{presale.maxBuy || 'Not set'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Lock Duration</p>
                            <p className="font-medium">{presale.lockDuration ? `${presale.lockDuration} days` : 'Not set'}</p>
                        </div>
                        {presale.startTime && (
                            <div>
                                <p className="text-sm text-gray-600">Start Time</p>
                                <p className="font-medium">{new Date(presale.startTime).toLocaleString()}</p>
                            </div>
                        )}
                        {presale.endTime && (
                            <div>
                                <p className="text-sm text-gray-600">End Time</p>
                                <p className="font-medium">{new Date(presale.endTime).toLocaleString()}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Actions */}
                {presale.status === 'draft' && (
                    <div className="flex gap-4">
                        <a
                            href={`/presale/create?id=${presale.id}`}
                            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700"
                        >
                            Continue Editing
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
