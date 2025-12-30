/**
 * PRESALE CREATE PAGE (VISUAL STEPPER ONLY)
 * UI ONLY — MOCK
 * 
 * Visual stepper for presale creation
 * NO business logic, NO validation, NO simulations
 * STRICTLY VISUAL ONLY
 */

'use client';

import React, { useState } from 'react';
import {
    Card,
    Button,
    Input,
    Stepper,
    Badge,
} from '../../components';
import type { Step } from '../../components/Stepper';
import type { PresaleConfig } from '../../states';

// UI ONLY — MOCK
// Step definitions (VISUAL ONLY)
const STEPS: Step[] = [
    { id: 'configure', label: 'Configure', description: 'Token & presale details', status: 'current' },
    { id: 'validate', label: 'Validate', description: 'Review configuration', status: 'upcoming' },
    { id: 'publish', label: 'Publish', description: 'Deploy presale', status: 'upcoming' },
];

type StepId = 'configure' | 'validate' | 'publish';

export function PresaleCreatePage() {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [steps, setSteps] = useState<Step[]>(STEPS);

    // UI ONLY — MOCK
    // Form data (display only, no validation)
    const [formData, setFormData] = useState<Partial<PresaleConfig>>({
        chain: 'ethereum',
        liquidityPercent: 70,
        lockDuration: 365,
    });

    const currentStepId = steps[currentStepIndex].id as StepId;

    // UI ONLY — MOCK
    // Update step status (VISUAL ONLY)
    const updateStepStatus = (index: number, status: Step['status']) => {
        setSteps((prev) =>
            prev.map((step, i) => (i === index ? { ...step, status } : step))
        );
    };

    // UI ONLY — MOCK
    // Handle next step (VISUAL ONLY)
    const handleNext = () => {
        if (currentStepIndex < steps.length - 1) {
            // Mark current as completed
            updateStepStatus(currentStepIndex, 'completed');

            // Move to next
            const nextIndex = currentStepIndex + 1;
            setCurrentStepIndex(nextIndex);
            updateStepStatus(nextIndex, 'current');
        }
    };

    // UI ONLY — MOCK
    // Handle previous step (VISUAL ONLY)
    const handlePrevious = () => {
        if (currentStepIndex > 0) {
            // Mark current as upcoming
            updateStepStatus(currentStepIndex, 'upcoming');

            // Move to previous
            const prevIndex = currentStepIndex - 1;
            setCurrentStepIndex(prevIndex);
            updateStepStatus(prevIndex, 'current');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="mb-4"
                        onClick={() => console.log('Navigate back')}
                    >
                        ← Back
                    </Button>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Presale</h1>
                    <p className="text-gray-600">Visual stepper demonstration (UI ONLY)</p>
                </div>

                {/* Stepper (VISUAL ONLY) */}
                <div className="mb-8">
                    <Stepper steps={steps} orientation="horizontal" />
                </div>

                {/* Step Content (VISUAL ONLY) */}
                <Card variant="elevated" className="mb-6">
                    {currentStepId === 'configure' && (
                        <ConfigureStep formData={formData} setFormData={setFormData} />
                    )}
                    {currentStepId === 'validate' && (
                        <ValidateStep formData={formData} />
                    )}
                    {currentStepId === 'publish' && (
                        <PublishStep formData={formData} />
                    )}
                </Card>

                {/* Navigation (VISUAL ONLY) */}
                <div className="flex justify-between">
                    <Button
                        variant="outline"
                        onClick={handlePrevious}
                        isDisabled={currentStepIndex === 0}
                    >
                        Previous
                    </Button>
                    {currentStepIndex === steps.length - 1 ? (
                        <Button variant="primary" isDisabled>
                            Submit Presale for Review
                        </Button>
                    ) : (
                        <Button variant="primary" onClick={handleNext}>
                            Next
                        </Button>
                    )}
                </div>

                {/* UI ONLY Notice */}
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        <strong>UI ONLY — MOCK:</strong> This is a visual demonstration only.
                        No validation or publishing logic is implemented.
                    </p>
                </div>
            </div>
        </div>
    );
}

/**
 * Configure Step Component
 * UI ONLY — MOCK (VISUAL ONLY, NO VALIDATION)
 */
function ConfigureStep({
    formData,
    setFormData,
}: {
    formData: Partial<PresaleConfig>;
    setFormData: React.Dispatch<React.SetStateAction<Partial<PresaleConfig>>>;
}) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Token Configuration</h2>

            {/* Token Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Token Name"
                    placeholder="e.g., My Token"
                    value={formData.tokenName || ''}
                    onChange={(e) => setFormData({ ...formData, tokenName: e.target.value })}
                />
                <Input
                    label="Token Symbol"
                    placeholder="e.g., MTK"
                    value={formData.tokenSymbol || ''}
                    onChange={(e) => setFormData({ ...formData, tokenSymbol: e.target.value })}
                />
            </div>

            <Input
                label="Token Address"
                placeholder="0x..."
                value={formData.tokenAddress || ''}
                onChange={(e) => setFormData({ ...formData, tokenAddress: e.target.value })}
                helperText="Contract address of your token"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Total Supply"
                    type="number"
                    placeholder="1000000"
                    value={formData.totalSupply || ''}
                    onChange={(e) => setFormData({ ...formData, totalSupply: e.target.value })}
                />
                <Input
                    label="Presale Rate"
                    type="number"
                    placeholder="1000"
                    value={formData.presaleRate || ''}
                    onChange={(e) => setFormData({ ...formData, presaleRate: e.target.value })}
                    helperText="Tokens per 1 unit"
                />
            </div>

            <h2 className="text-xl font-semibold mb-4 mt-8">Presale Configuration</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Soft Cap"
                    type="number"
                    placeholder="50"
                    value={formData.softCap || ''}
                    onChange={(e) => setFormData({ ...formData, softCap: e.target.value })}
                />
                <Input
                    label="Hard Cap"
                    type="number"
                    placeholder="100"
                    value={formData.hardCap || ''}
                    onChange={(e) => setFormData({ ...formData, hardCap: e.target.value })}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Min Contribution"
                    type="number"
                    placeholder="0.1"
                    value={formData.minContribution || ''}
                    onChange={(e) => setFormData({ ...formData, minContribution: e.target.value })}
                />
                <Input
                    label="Max Contribution"
                    type="number"
                    placeholder="5"
                    value={formData.maxContribution || ''}
                    onChange={(e) => setFormData({ ...formData, maxContribution: e.target.value })}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Start Time"
                    type="datetime-local"
                    value={formData.startTime ? new Date(formData.startTime).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setFormData({ ...formData, startTime: new Date(e.target.value) })}
                />
                <Input
                    label="End Time"
                    type="datetime-local"
                    value={formData.endTime ? new Date(formData.endTime).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setFormData({ ...formData, endTime: new Date(e.target.value) })}
                />
            </div>

            <h2 className="text-xl font-semibold mb-4 mt-8">Liquidity Configuration</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Liquidity %"
                    type="number"
                    placeholder="70"
                    value={formData.liquidityPercent || ''}
                    onChange={(e) => setFormData({ ...formData, liquidityPercent: parseInt(e.target.value) })}
                    helperText="Percentage of raised funds for liquidity"
                />
                <Input
                    label="Lock Duration (days)"
                    type="number"
                    placeholder="365"
                    value={formData.lockDuration || ''}
                    onChange={(e) => setFormData({ ...formData, lockDuration: parseInt(e.target.value) })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Chain</label>
                <div className="flex gap-2">
                    {(['ethereum', 'bsc', 'polygon', 'solana'] as const).map((chain) => (
                        <Badge
                            key={chain}
                            variant={formData.chain === chain ? 'default' : 'neutral'}
                            className="cursor-pointer"
                            onClick={() => setFormData({ ...formData, chain })}
                        >
                            {chain.toUpperCase()}
                        </Badge>
                    ))}
                </div>
            </div>
        </div>
    );
}

/**
 * Validate Step Component
 * UI ONLY — MOCK (VISUAL ONLY)
 */
function ValidateStep({ formData }: { formData: Partial<PresaleConfig> }) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Review Configuration</h2>
            <p className="text-gray-600 mb-6">
                Visual review of entered data (UI ONLY — MOCK)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ReviewSection title="Token Information">
                    <ReviewItem label="Name" value={formData.tokenName} />
                    <ReviewItem label="Symbol" value={formData.tokenSymbol} />
                    <ReviewItem label="Address" value={formData.tokenAddress} mono />
                    <ReviewItem label="Total Supply" value={formData.totalSupply} />
                    <ReviewItem label="Presale Rate" value={formData.presaleRate} />
                </ReviewSection>

                <ReviewSection title="Presale Details">
                    <ReviewItem label="Soft Cap" value={formData.softCap} />
                    <ReviewItem label="Hard Cap" value={formData.hardCap} />
                    <ReviewItem label="Min Contribution" value={formData.minContribution} />
                    <ReviewItem label="Max Contribution" value={formData.maxContribution} />
                    <ReviewItem label="Chain" value={formData.chain?.toUpperCase()} />
                </ReviewSection>

                <ReviewSection title="Timeline">
                    <ReviewItem
                        label="Start Time"
                        value={formData.startTime ? new Date(formData.startTime).toLocaleString() : ''}
                    />
                    <ReviewItem
                        label="End Time"
                        value={formData.endTime ? new Date(formData.endTime).toLocaleString() : ''}
                    />
                </ReviewSection>

                <ReviewSection title="Liquidity">
                    <ReviewItem label="Liquidity %" value={`${formData.liquidityPercent}%`} />
                    <ReviewItem label="Lock Duration" value={`${formData.lockDuration} days`} />
                </ReviewSection>
            </div>
        </div>
    );
}

/**
 * Publish Step Component
 * KYC & Developer Information Form
 */
function PublishStep({ formData }: { formData: Partial<PresaleConfig> }) {
    const [kycData, setKycData] = useState({
        // Developer Info
        fullName: '',
        address: '',
        whatsapp: '',
        email: '',
        telegram: '',

        // Project Social Media
        projectTelegram: '',
        projectDiscord: '',
        projectTwitter: '',
        projectWebsite: '',

        // Documents
        idDocument: null as File | null,
        selfie: null as File | null,
    });

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Developer Information & KYC</h2>
                <p className="text-gray-600">
                    Complete your profile and upload required documents before submitting presale for review
                </p>
            </div>

            {/* Developer Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Developer Information</h3>

                <Input
                    label="Full Name *"
                    placeholder="Enter your full name"
                    value={kycData.fullName}
                    onChange={(e) => setKycData({ ...kycData, fullName: e.target.value })}
                    required
                />

                <Input
                    label="Address *"
                    placeholder="Enter your complete address"
                    value={kycData.address}
                    onChange={(e) => setKycData({ ...kycData, address: e.target.value })}
                    required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="WhatsApp *"
                        placeholder="+62 812 3456 7890"
                        value={kycData.whatsapp}
                        onChange={(e) => setKycData({ ...kycData, whatsapp: e.target.value })}
                        required
                    />
                    <Input
                        label="Email *"
                        type="email"
                        placeholder="your@email.com"
                        value={kycData.email}
                        onChange={(e) => setKycData({ ...kycData, email: e.target.value })}
                        required
                    />
                </div>

                <Input
                    label="Telegram Username"
                    placeholder="@yourusername"
                    value={kycData.telegram}
                    onChange={(e) => setKycData({ ...kycData, telegram: e.target.value })}
                />
            </div>

            {/* Project Social Media */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Project Social Media</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Telegram Group/Channel"
                        placeholder="https://t.me/yourproject"
                        value={kycData.projectTelegram}
                        onChange={(e) => setKycData({ ...kycData, projectTelegram: e.target.value })}
                    />
                    <Input
                        label="Discord Server"
                        placeholder="https://discord.gg/yourproject"
                        value={kycData.projectDiscord}
                        onChange={(e) => setKycData({ ...kycData, projectDiscord: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Twitter/X"
                        placeholder="https://twitter.com/yourproject"
                        value={kycData.projectTwitter}
                        onChange={(e) => setKycData({ ...kycData, projectTwitter: e.target.value })}
                    />
                    <Input
                        label="Official Website"
                        placeholder="https://yourproject.com"
                        value={kycData.projectWebsite}
                        onChange={(e) => setKycData({ ...kycData, projectWebsite: e.target.value })}
                    />
                </div>
            </div>

            {/* Document Upload */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Identity Verification</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            ID Document (KTP/Passport) *
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => setKycData({ ...kycData, idDocument: e.target.files?.[0] || null })}
                                className="hidden"
                                id="id-document"
                            />
                            <label htmlFor="id-document" className="cursor-pointer">
                                <div className="text-gray-600">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <p className="mt-2 text-sm">
                                        {kycData.idDocument ? kycData.idDocument.name : 'Click to upload KTP or Passport'}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, PDF up to 10MB</p>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Selfie with ID (Optional)
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setKycData({ ...kycData, selfie: e.target.files?.[0] || null })}
                                className="hidden"
                                id="selfie"
                            />
                            <label htmlFor="selfie" className="cursor-pointer">
                                <div className="text-gray-600">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <p className="mt-2 text-sm">
                                        {kycData.selfie ? kycData.selfie.name : 'Click to upload selfie with your ID'}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Configuration Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Presale Configuration Summary</h3>
                <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                    <li>Chain: {formData.chain?.toUpperCase() || 'N/A'}</li>
                    <li>Start: {formData.startTime ? new Date(formData.startTime).toLocaleString() : 'N/A'}</li>
                    <li>End: {formData.endTime ? new Date(formData.endTime).toLocaleString() : 'N/A'}</li>
                    <li>Lock Duration: {formData.lockDuration} days</li>
                </ul>
            </div>

            {/* Important Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-900 mb-2">📋 Important Information</h3>
                <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                    <li>Your presale will be submitted for admin review</li>
                    <li>Admin will verify your KYC documents and presale configuration</li>
                    <li>Only admin can deploy/publish presale after approval</li>
                    <li>You will be notified once your presale is approved</li>
                </ul>
            </div>
        </div>
    );
}

/**
 * Review Section Component
 * UI ONLY — MOCK
 */
function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">{title}</h3>
            <div className="space-y-2">{children}</div>
        </div>
    );
}

/**
 * Review Item Component
 * UI ONLY — MOCK
 */
function ReviewItem({ label, value, mono = false }: { label: string; value?: string; mono?: boolean }) {
    return (
        <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">{label}</span>
            <span className={`font-semibold ${mono ? 'font-mono text-xs' : ''}`}>
                {value || 'N/A'}
            </span>
        </div>
    );
}
