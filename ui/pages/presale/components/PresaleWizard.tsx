// PRESALE WIZARD ROOT
// 4-step wizard for presale creation

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Stepper, type Step } from '../../../components/Stepper';
import { StepToken } from './StepToken';
import { StepSaleParams } from './StepSaleParams';
import { StepDocuments } from './StepDocuments';
import { StepReview } from './StepReview';
import { PresaleStatusBanner } from './PresaleStatusBanner';
import {
    createPresaleDraft,
    updatePresaleDraft,
    submitPresale,
    getPresaleDetail,
    type PresaleResponse,
} from '../../../lib/api/presale';

const STEPS: Step[] = [
    { id: 'token', label: 'Token & Chain', description: 'Select blockchain and token', status: 'current' },
    { id: 'params', label: 'Sale Parameters', description: 'Configure presale settings', status: 'upcoming' },
    { id: 'documents', label: 'KYC & Documents', description: 'Verify identity and upload docs', status: 'upcoming' },
    { id: 'review', label: 'Review & Submit', description: 'Review and submit for approval', status: 'upcoming' },
];

export function PresaleWizard({ initialPresaleId }: { initialPresaleId?: string }) {
    const router = useRouter();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [steps, setSteps] = useState<Step[]>(STEPS);
    const [presaleId, setPresaleId] = useState<string | undefined>(initialPresaleId);
    const [presale, setPresale] = useState<PresaleResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [kycStatus, setKycStatus] = useState<string>('not_submitted');

    // Load presale data if ID exists
    useEffect(() => {
        if (presaleId) {
            loadPresale();
        }
    }, [presaleId]);

    const loadPresale = async () => {
        if (!presaleId) return;
        try {
            const data = await getPresaleDetail(presaleId);
            setPresale(data);

            // Fetch real KYC status from API
            try {
                const kycResponse = await fetch('/api/kyc/me', {
                    credentials: 'include',
                });
                if (kycResponse.ok) {
                    const kycData = await kycResponse.json();
                    setKycStatus(kycData.status || 'not_submitted');
                } else {
                    setKycStatus('not_submitted');
                }
            } catch (kycError) {
                console.error('Failed to fetch KYC status:', kycError);
                setKycStatus('not_submitted');
            }
        } catch (error: any) {
            console.error('Failed to load presale:', error);
        }
    };

    const updateStepStatus = (index: number, status: Step['status']) => {
        setSteps((prev) =>
            prev.map((step, i) => (i === index ? { ...step, status } : step))
        );
    };

    const goToStep = (index: number) => {
        if (presale?.status !== 'draft') return; // Prevent navigation if not draft
        updateStepStatus(currentStepIndex, 'completed');
        setCurrentStepIndex(index);
        updateStepStatus(index, 'current');
    };

    // Step 1: Create draft with token
    const handleTokenSubmit = async (data: { chain: 'EVM' | 'SOLANA'; tokenAddress: string }) => {
        setLoading(true);
        try {
            const result = await createPresaleDraft(data);
            setPresaleId(result.presaleId);
            await loadPresale();
            goToStep(1);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Update sale params
    const handleSaleParamsSave = async (data: any) => {
        if (!presaleId) return;
        setLoading(true);
        try {
            await updatePresaleDraft(presaleId, data);
            await loadPresale();
            goToStep(2);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Step 4: Submit for review
    const handleSubmit = async () => {
        if (!presaleId) return;
        setLoading(true);
        try {
            await submitPresale(presaleId);
            router.push(`/presale/${presaleId}`);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    const currentStepId = steps[currentStepIndex].id;
    const isLocked = presale?.status !== 'draft' && presale?.status !== undefined;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Presale</h1>
                    <p className="text-gray-600">Curated launchpad - Admin approval required</p>
                </div>

                {/* Status Banner */}
                {presale && <PresaleStatusBanner status={presale.status as any} />}

                {/* Stepper */}
                <div className="mb-8">
                    <Stepper steps={steps} orientation="horizontal" />
                </div>

                {/* Step Content */}
                <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
                    {currentStepId === 'token' && (
                        <StepToken
                            chain={presale?.chain as any}
                            tokenAddress={presale?.tokenAddress}
                            tokenMetadata={presale?.tokenMetadata}
                            onSubmit={handleTokenSubmit}
                            loading={loading}
                        />
                    )}

                    {currentStepId === 'params' && presale && (
                        <StepSaleParams
                            initialData={presale}
                            onSave={handleSaleParamsSave}
                            loading={loading}
                        />
                    )}

                    {currentStepId === 'documents' && (
                        <StepDocuments
                            kycStatus={kycStatus as any}
                            documents={[]}
                        />
                    )}

                    {currentStepId === 'review' && presale && (
                        <StepReview
                            presale={presale}
                            kycStatus={kycStatus}
                            onSubmit={handleSubmit}
                            loading={loading}
                        />
                    )}
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                    <button
                        onClick={() => goToStep(currentStepIndex - 1)}
                        disabled={currentStepIndex === 0 || isLocked}
                        className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                    {currentStepIndex < steps.length - 1 && presale && (
                        <button
                            onClick={() => goToStep(currentStepIndex + 1)}
                            disabled={isLocked}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    )}
                </div>

                {/* Info */}
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                        <strong>Note:</strong> This is a curated launchpad. Your presale will be reviewed by admin before going live.
                        You cannot launch directly.
                    </p>
                </div>
            </div>
        </div>
    );
}
