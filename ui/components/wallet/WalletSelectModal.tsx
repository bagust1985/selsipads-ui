'use client';

import { Modal } from '../Modal';
import { handleWalletConnect } from '../../utils/wallet.handler';
import { useAuth } from '../../states/auth.state';

export type WalletType = 'metamask' | 'phantom' | 'walletconnect';

export interface WalletSelectModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const walletOptions = [
    {
        id: 'metamask' as WalletType,
        name: 'MetaMask',
        description: 'EVM Wallet',
        type: 'evm' as const,
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 40 40" fill="none">
                <path d="M36 22.4L20.4 4L4 22.4L9.6 28L20.4 17.2L31.2 28L36 22.4Z" fill="#E2761B" />
                <path d="M20.4 17.2L9.6 28L14.8 33.2L20.4 28.4L26 0 33.2L31.2 28L20.4 17.2Z" fill="#CC6228" />
            </svg>
        ),
    },
    {
        id: 'phantom' as WalletType,
        name: 'Phantom',
        description: 'Solana Wallet',
        type: 'solana' as const,
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="8" fill="#AB9FF2" />
                <path d="M12 20L20 12L28 20L20 28L12 20Z" fill="white" />
            </svg>
        ),
    },
    {
        id: 'walletconnect' as WalletType,
        name: 'WalletConnect',
        description: 'Multi-chain Wallet',
        type: 'evm' as const,
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 40 40" fill="none">
                <path d="M20 8C12 8 8 12 8 20C8 28 12 32 20 32C28 32 32 28 32 20C32 12 28 8 20 8Z" fill="#3B99FC" />
                <path d="M14 20L20 14L26 20L20 26L14 20Z" fill="white" />
            </svg>
        ),
    },
];

export function WalletSelectModal({
    isOpen,
    onClose,
}: WalletSelectModalProps) {
    const { login } = useAuth();

    const handleWalletSelect = async (wallet: typeof walletOptions[0]) => {
        console.log('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Wallet selected:', wallet.id);

        // STEP 7E.5 — UI AUTH INTEGRATION ONLY
        // Call real backend auth (nonce → sign → verify → session)
        try {
            let walletAddress: string;

            // Request wallet address from browser extension
            if (wallet.type === 'evm') {
                // EVM wallets (MetaMask, WalletConnect)
                if (!window.ethereum) {
                    throw new Error('MetaMask not installed');
                }
                const accounts = await window.ethereum.request({
                    method: 'eth_requestAccounts',
                    params: [],
                });
                walletAddress = accounts[0];
            } else {
                // Solana wallet (Phantom)
                if (!window.solana) {
                    throw new Error('Phantom wallet not installed');
                }
                await window.solana.connect();
                walletAddress = window.solana.publicKey.toString();
            }

            // Call wallet connect handler with login function
            await handleWalletConnect(walletAddress, wallet.type, login);
            onClose();
        } catch (error) {
            console.error('STEP 7E.5 — UI AUTH INTEGRATION ONLY: Wallet connection failed:', error);
            alert(`Failed to connect ${wallet.name}: ${(error as Error).message}`);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Connect Wallet"
            size="md"
            footer={
                <div className="text-sm text-gray-600">
                    Don't have a wallet? <button className="text-blue-600 hover:underline">Get started</button>
                </div>
            }
        >
            <p className="text-gray-600 mb-4">Select your preferred wallet</p>
            <div className="space-y-3">
                {walletOptions.map((wallet) => (
                    <button
                        key={wallet.id}
                        onClick={() => handleWalletSelect(wallet)}
                        className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
                    >
                        <div className="w-10 h-10 flex items-center justify-center">
                            {wallet.icon}
                        </div>
                        <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900">{wallet.name}</div>
                            <div className="text-sm text-gray-500">{wallet.description}</div>
                        </div>
                        <svg
                            className="w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                ))}
            </div>
        </Modal>
    );
}
