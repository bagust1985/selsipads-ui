// STEP 2: SALE PARAMETERS
// Configure presale parameters

'use client';

import { useState, useEffect } from 'react';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';

interface StepSaleParamsProps {
    initialData?: {
        tokensForSale?: string;
        softCap?: string;
        hardCap?: string;
        minBuy?: string;
        maxBuy?: string;
        startTime?: string;
        endTime?: string;
        lockDuration?: number;
    };
    onSave: (data: any) => Promise<void>;
    loading?: boolean;
}

export function StepSaleParams({ initialData, onSave, loading }: StepSaleParamsProps) {
    const [formData, setFormData] = useState({
        tokensForSale: initialData?.tokensForSale || '',
        softCap: initialData?.softCap || '',
        hardCap: initialData?.hardCap || '',
        minBuy: initialData?.minBuy || '',
        maxBuy: initialData?.maxBuy || '',
        startTime: initialData?.startTime ? new Date(initialData.startTime).toISOString().slice(0, 16) : '',
        endTime: initialData?.endTime ? new Date(initialData.endTime).toISOString().slice(0, 16) : '',
        lockDuration: initialData?.lockDuration?.toString() || '365',
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        // Basic UX validation
        if (!formData.tokensForSale || !formData.softCap || !formData.hardCap) {
            alert('Please fill in all required fields');
            return;
        }

        await onSave({
            tokensForSale: formData.tokensForSale,
            softCap: formData.softCap,
            hardCap: formData.hardCap,
            minBuy: formData.minBuy,
            maxBuy: formData.maxBuy,
            startTime: formData.startTime ? new Date(formData.startTime).toISOString() : undefined,
            endTime: formData.endTime ? new Date(formData.endTime).toISOString() : undefined,
            lockDuration: parseInt(formData.lockDuration),
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Sale Parameters</h2>
                <p className="text-gray-600">Configure your presale settings</p>
            </div>

            {/* Tokens for Sale */}
            <Input
                label="Tokens for Sale *"
                type="number"
                value={formData.tokensForSale}
                onChange={(e) => handleChange('tokensForSale', e.target.value)}
                placeholder="1000000"
                helperText="Number of tokens to sell in presale"
            />

            {/* Caps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Soft Cap *"
                    type="number"
                    value={formData.softCap}
                    onChange={(e) => handleChange('softCap', e.target.value)}
                    placeholder="50"
                    helperText="Minimum raise goal"
                />
                <Input
                    label="Hard Cap *"
                    type="number"
                    value={formData.hardCap}
                    onChange={(e) => handleChange('hardCap', e.target.value)}
                    placeholder="100"
                    helperText="Maximum raise goal"
                />
            </div>

            {/* Buy Limits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Min Buy *"
                    type="number"
                    value={formData.minBuy}
                    onChange={(e) => handleChange('minBuy', e.target.value)}
                    placeholder="0.1"
                    helperText="Minimum contribution per user"
                />
                <Input
                    label="Max Buy *"
                    type="number"
                    value={formData.maxBuy}
                    onChange={(e) => handleChange('maxBuy', e.target.value)}
                    placeholder="5"
                    helperText="Maximum contribution per user"
                />
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Start Time *"
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) => handleChange('startTime', e.target.value)}
                />
                <Input
                    label="End Time *"
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) => handleChange('endTime', e.target.value)}
                />
            </div>

            {/* Lock Duration */}
            <Input
                label="Liquidity Lock Duration (days) *"
                type="number"
                value={formData.lockDuration}
                onChange={(e) => handleChange('lockDuration', e.target.value)}
                placeholder="365"
                helperText="How long liquidity will be locked"
            />

            {/* Save Button */}
            <Button
                variant="primary"
                onClick={handleSave}
                disabled={loading}
                className="w-full"
            >
                {loading ? 'Saving...' : 'Save & Continue'}
            </Button>
        </div>
    );
}
