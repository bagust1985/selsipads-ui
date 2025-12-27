'use client';

// STEP 7E.5 — UI AUTH INTEGRATION ONLY
// Wallet connect handler for real backend auth

export async function handleWalletConnect(
  walletAddress: string,
  walletType: 'evm' | 'solana',
  login: (walletAddress: string, walletType: 'evm' | 'solana', signature: string) => Promise<void>
): Promise<void> {
  // STEP 7E.5 — UI AUTH INTEGRATION ONLY
  // Auth flow: nonce → sign → verify → session

  // 1. Fetch nonce from backend
  const nonceResponse = await fetch(`/api/auth/nonce/${walletAddress}`, {
    credentials: 'include',
  });

  if (!nonceResponse.ok) {
    throw new Error('Failed to get nonce');
  }

  const { nonce } = await nonceResponse.json();
  const message = `Sign this message to authenticate with Selsipads: ${nonce}`;

  // 2. Request signature from wallet
  let signature: string;

  if (walletType === 'evm') {
    // EVM: Use window.ethereum.request
    if (!window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    signature = await window.ethereum.request({
      method: 'personal_sign',
      params: [message, walletAddress],
    });
  } else if (walletType === 'solana') {
    // Solana: Use window.solana (Phantom)
    if (!window.solana) {
      throw new Error('Phantom wallet not installed');
    }

    const signMessage = (window as any).solana.signMessage;
    const messageBytes = new TextEncoder().encode(message);
    const signatureData = await signMessage(messageBytes, 'utf8');
    signature = Buffer.from(signatureData.signature).toString('base64');
  } else {
    throw new Error('Unsupported wallet type');
  }

  // 3. Call login function (passed from component)
  await login(walletAddress, walletType, signature);
}

// STEP 7E.5 — UI AUTH INTEGRATION ONLY
// Export window types for wallet APIs
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
    };
    solana?: {
      connect: () => Promise<{ publicKey: { toString: () => string } }>;
      publicKey: { toString: () => string };
      signMessage: (message: Uint8Array, encoding: string) => Promise<any>;
    };
  }
}
