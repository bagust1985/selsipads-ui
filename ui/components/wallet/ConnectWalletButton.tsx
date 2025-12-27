'use client';

import { Button } from '../Button';

export interface ConnectWalletButtonProps {
    sessionState: 'guest' | 'wallet_connected' | 'authenticating' | 'authenticated';
    onClick: () => void;
    variant?: 'primary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

export function ConnectWalletButton({
    sessionState,
    onClick,
    variant = 'outline',
    size = 'sm',
}: ConnectWalletButtonProps) {
    const isLoading = sessionState === 'authenticating';

    return (
        <Button
            variant={variant}
            size={size}
            onClick={isLoading ? undefined : onClick}
            disabled={isLoading}
        >
            {isLoading ? 'Connecting...' : 'Connect Wallet'}
        </Button>
    );
}
