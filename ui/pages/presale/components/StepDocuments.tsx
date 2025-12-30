// STEP 3: KYC & DOCUMENTS
// Show KYC status and document upload

'use client';

import { useState } from 'react';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';
import { uploadKYCDocument, submitKYC } from '../../../lib/api/kyc';

interface StepDocumentsProps {
    kycStatus?: 'not_submitted' | 'under_review' | 'approved' | 'rejected';
    documents?: Array<{
        id: string;
        type: string;
        status: string;
        fileUrl?: string;
    }>;
    onKYCSubmit?: () => Promise<void>;
}

export function StepDocuments({ kycStatus = 'not_submitted', documents = [], onKYCSubmit }: StepDocumentsProps) {
    const [loading, setLoading] = useState(false);
    const [kycData, setKycData] = useState({
        fullName: '',
        address: '',
        whatsapp: '',
        email: '',
        telegram: '',
        idDocument: null as File | null,
        selfie: null as File | null,
    });

    const kycStatusConfig = {
        not_submitted: { color: 'gray', text: 'Not Submitted', icon: '⚠️' },
        under_review: { color: 'yellow', text: 'Under Review', icon: '⏳' },
        approved: { color: 'green', text: 'Approved', icon: '✅' },
        rejected: { color: 'red', text: 'Rejected', icon: '❌' },
    };

    const config = kycStatusConfig[kycStatus];

    const handleSubmitKYC = async () => {
        if (!kycData.fullName || !kycData.address || !kycData.whatsapp || !kycData.email || !kycData.idDocument) {
            alert('Please fill in all required fields and upload ID document');
            return;
        }

        setLoading(true);
        try {
            // Upload documents
            const idDocUrl = await uploadKYCDocument(kycData.idDocument);
            const selfieUrl = kycData.selfie ? await uploadKYCDocument(kycData.selfie) : undefined;

            // Submit KYC
            await submitKYC({
                fullName: kycData.fullName,
                address: kycData.address,
                whatsapp: kycData.whatsapp,
                email: kycData.email,
                telegram: kycData.telegram,
                idDocumentUrl: idDocUrl,
                selfieUrl,
            });

            alert('KYC submitted successfully! Please wait for admin review.');
            if (onKYCSubmit) await onKYCSubmit();
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">KYC & Documents</h2>
                <p className="text-gray-600">Submit your KYC and project documents</p>
            </div>

            {/* KYC Status */}
            <div className={`bg-${config.color}-50 border border-${config.color}-200 rounded-lg p-6`}>
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{config.icon}</span>
                    <h3 className={`text-lg font-bold text-${config.color}-900`}>
                        Developer KYC: {config.text}
                    </h3>
                </div>
                <p className={`text-sm text-${config.color}-700`}>
                    {kycStatus === 'not_submitted' && 'Please submit your KYC information below'}
                    {kycStatus === 'under_review' && 'Your KYC is being reviewed by admin'}
                    {kycStatus === 'approved' && 'Your KYC has been approved'}
                    {kycStatus === 'rejected' && 'Your KYC was rejected. Please contact admin.'}
                </p>
            </div>

            {/* KYC Form (if not submitted or rejected) */}
            {(kycStatus === 'not_submitted' || kycStatus === 'rejected') && (
                <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                    <h3 className="font-semibold text-gray-900 mb-4">Developer Information</h3>

                    <Input
                        label="Full Name *"
                        value={kycData.fullName}
                        onChange={(e) => setKycData({ ...kycData, fullName: e.target.value })}
                        placeholder="Enter your full name"
                    />

                    <Input
                        label="Address *"
                        value={kycData.address}
                        onChange={(e) => setKycData({ ...kycData, address: e.target.value })}
                        placeholder="Enter your complete address"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="WhatsApp *"
                            value={kycData.whatsapp}
                            onChange={(e) => setKycData({ ...kycData, whatsapp: e.target.value })}
                            placeholder="+62 812 3456 7890"
                        />
                        <Input
                            label="Email *"
                            type="email"
                            value={kycData.email}
                            onChange={(e) => setKycData({ ...kycData, email: e.target.value })}
                            placeholder="your@email.com"
                        />
                    </div>

                    <Input
                        label="Telegram Username"
                        value={kycData.telegram}
                        onChange={(e) => setKycData({ ...kycData, telegram: e.target.value })}
                        placeholder="@yourusername"
                    />

                    <div className="space-y-4 mt-6">
                        <h3 className="font-semibold text-gray-900">Identity Verification</h3>

                        {/* ID Document Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                ID Document (KTP/Passport) *
                            </label>
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => setKycData({ ...kycData, idDocument: e.target.files?.[0] || null })}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            {kycData.idDocument && (
                                <p className="text-sm text-green-600 mt-1">✓ {kycData.idDocument.name}</p>
                            )}
                        </div>

                        {/* Selfie Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Selfie with ID (Optional)
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setKycData({ ...kycData, selfie: e.target.files?.[0] || null })}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            {kycData.selfie && (
                                <p className="text-sm text-green-600 mt-1">✓ {kycData.selfie.name}</p>
                            )}
                        </div>
                    </div>

                    <Button
                        variant="primary"
                        onClick={handleSubmitKYC}
                        disabled={loading}
                        className="w-full mt-4"
                    >
                        {loading ? 'Submitting KYC...' : 'Submit KYC'}
                    </Button>
                </div>
            )}

            {/* Blocking Banner if KYC not approved */}
            {kycStatus !== 'approved' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h3 className="font-bold text-red-900 mb-2">⚠️ KYC Required</h3>
                    <p className="text-sm text-red-700">
                        You must have an approved KYC before submitting your presale for review.
                        {kycStatus === 'not_submitted' && ' Please fill in the form above and submit your KYC.'}
                        {kycStatus === 'under_review' && ' Your KYC is currently under review. Please wait for admin approval.'}
                        {kycStatus === 'rejected' && ' Your KYC was rejected. Please resubmit with correct information.'}
                    </p>
                </div>
            )}

            {/* Project Documents */}
            <div>
                <h3 className="font-semibold text-gray-900 mb-4">Project Documents</h3>
                {documents.length === 0 ? (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                        <p className="text-gray-600">No documents uploaded yet</p>
                        <p className="text-sm text-gray-500 mt-1">
                            Documents will be reviewed after KYC approval
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{doc.type}</p>
                                    {doc.fileUrl && (
                                        <p className="text-sm text-gray-500 font-mono">{doc.fileUrl}</p>
                                    )}
                                </div>
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-medium ${doc.status === 'approved'
                                            ? 'bg-green-100 text-green-800'
                                            : doc.status === 'rejected'
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                >
                                    {doc.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Admin will review your KYC and documents before approving your presale.
                </p>
            </div>
        </div>
    );
}
