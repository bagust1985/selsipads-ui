// STEP 1: TOKEN & CHAIN
// Select chain and token address, fetch metadata

'use client';

import { useState } from 'react';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';
import type { TokenMetadata } from '../../../lib/api/presale';

interface StepTokenProps {
    chain?: 'EVM' | 'SOLANA';
    tokenAddress?: string;
    tokenMetadata?: TokenMetadata;
    onSubmit: (data: { chain: 'EVM' | 'SOLANA'; tokenAddress: string }) => Promise<void>;
    loading?: boolean;
}

export function StepToken({
    chain: initialChain,
    tokenAddress: initialTokenAddress,
    tokenMetadata,
    onSubmit,
    loading,
}: StepTokenProps) {
    const [chain, setChain] = useState<'EVM' | 'SOLANA'>(initialChain || 'EVM');
    const [tokenAddress, setTokenAddress] = useState(initialTokenAddress || '');

    const handleSubmit = async () => {
        if (!tokenAddress.trim()) {
            alert('Please enter token address');
            return;
        }
        await onSubmit({ chain, tokenAddress: tokenAddress.trim() });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Token & Chain</h2>
                <p className="text-gray-600">Select blockchain and enter your token address</p>
            </div>

            {/* Chain Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Blockchain *
                </label>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => setChain('EVM')}
                        disabled={!!tokenMetadata}
                        className={`flex-1 px-6 py-3 rounded-lg border-2 font-medium transition-colors ${chain === 'EVM'
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                            } ${tokenMetadata ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        EVM (Ethereum, BSC, Polygon)
                    </button>
                    <button
                        type="button"
                        onClick={() => setChain('SOLANA')}
                        disabled={!!tokenMetadata}
                        className={`flex-1 px-6 py-3 rounded-lg border-2 font-medium transition-colors ${chain === 'SOLANA'
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                            } ${tokenMetadata ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        Solana
                    </button>
                </div>
            </div>

            {/* Token Address */}
            <Input
                label="Token Address *"
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value)}
                placeholder={chain === 'EVM' ? '0x...' : 'Token mint address'}
                disabled={!!tokenMetadata}
                helperText={tokenMetadata ? 'Token address cannot be changed' : 'Enter your token contract address'}
            />

            {/* Token Metadata (Read-only) */}
            {tokenMetadata && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="font-semibold text-green-900 mb-4">✓ Token Verified</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-green-700 mb-1">Name</p>
                            <p className="font-medium text-green-900">{tokenMetadata.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-green-700 mb-1">Symbol</p>
                            <p className="font-medium text-green-900">{tokenMetadata.symbol}</p>
                        </div>
                        <div>
                            <p className="text-sm text-green-700 mb-1">Decimals</p>
                            <p className="font-medium text-green-900">{tokenMetadata.decimals}</p>
                        </div>
                        <div>
                            <p className="text-sm text-green-700 mb-1">Total Supply</p>
                            <p className="font-medium text-green-900 font-mono text-sm">
                                {tokenMetadata.totalSupply}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            {!tokenMetadata && (
                <Button
                    variant="primary"
                    onClick={handleSubmit}
                    disabled={loading || !tokenAddress.trim()}
                    className="w-full"
                >
                    {loading ? 'Fetching Token Metadata...' : 'Continue'}
                </Button>
            )}
        </div>
    );
}
