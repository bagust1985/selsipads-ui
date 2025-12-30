// STEP 4: REVIEW & SUBMIT
// Summary and submit for admin review

'use client';

import { Button } from '../../../components/Button';
import type { PresaleResponse } from '../../../lib/api/presale';

interface StepReviewProps {
    presale: PresaleResponse;
    kycStatus?: string;
    onSubmit: () => Promise<void>;
    loading?: boolean;
}

export function StepReview({ presale, kycStatus, onSubmit, loading }: StepReviewProps) {
    const canSubmit = kycStatus === 'approved' && presale.status === 'draft';

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit</h2>
                <p className="text-gray-600">Review your presale details before submitting for admin review</p>
            </div>

            {/* Token Info */}
            <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Token Information</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-600">Chain</p>
                        <p className="font-medium">{presale.chain || 'N/A'}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Token Address</p>
                        <p className="font-medium font-mono text-xs">{presale.tokenAddress || 'N/A'}</p>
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
                        </>
                    )}
                </div>
            </div>

            {/* Sale Parameters */}
            <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Sale Parameters</h3>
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
                        <p className="text-sm text-gray-600">Lock Duration</p>
                        <p className="font-medium">{presale.lockDuration ? `${presale.lockDuration} days` : 'Not set'}</p>
                    </div>
                </div>
            </div>

            {/* KYC Status */}
            <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">KYC Status</h3>
                <div className="flex items-center gap-3">
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${kycStatus === 'approved'
                                ? 'bg-green-100 text-green-800'
                                : kycStatus === 'under_review'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-gray-100 text-gray-800'
                            }`}
                    >
                        {kycStatus || 'Not submitted'}
                    </span>
                </div>
            </div>

            {/* Warning if cannot submit */}
            {!canSubmit && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h3 className="font-bold text-yellow-900 mb-2">⚠️ Cannot Submit Yet</h3>
                    <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                        {kycStatus !== 'approved' && <li>KYC must be approved</li>}
                        {presale.status !== 'draft' && <li>Presale is already submitted</li>}
                    </ul>
                </div>
            )}

            {/* Submit Button */}
            <Button
                variant="primary"
                onClick={onSubmit}
                disabled={loading || !canSubmit}
                className="w-full"
            >
                {loading ? 'Submitting...' : 'Submit for Admin Review'}
            </Button>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                    <strong>Important:</strong> After submission, your presale will be reviewed by admin.
                    You will not be able to edit it until admin provides feedback.
                </p>
            </div>
        </div>
    );
}
