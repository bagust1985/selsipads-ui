// PRESALE V0 - Types
// Curated, admin-gated presale system

export interface CreatePresaleRequest {
    chain: 'EVM' | 'SOLANA';
    tokenAddress: string;
}

export interface UpdatePresaleRequest {
    title?: string;
    description?: string;
    tokensForSale?: string;
    softCap?: string;
    hardCap?: string;
    minBuy?: string;
    maxBuy?: string;
    startTime?: string;
    endTime?: string;
    lockDuration?: number;
}

export interface SubmitPresaleRequest {
    // No body needed
}

export interface ReviewPresaleRequest {
    action: 'approve' | 'reject';
    note?: string;
}

export interface TokenMetadata {
    name: string;
    symbol: string;
    decimals: number;
    totalSupply: string;
}

export interface PresaleResponse {
    id: string;
    ownerId: string;
    status: string;
    chain?: string;
    tokenAddress?: string;
    tokenMetadata?: TokenMetadata;
    title?: string;
    description?: string;
    tokensForSale?: string;
    softCap?: string;
    hardCap?: string;
    minBuy?: string;
    maxBuy?: string;
    startTime?: string;
    endTime?: string;
    lockDuration?: number;
    createdAt: string;
    updatedAt: string;
}

export interface BrowsePresalesQuery {
    status?: string;
    limit?: number;
    offset?: number;
}

// KYC SUBMISSION TYPES

export interface KYCSubmissionRequest {
    fullName: string;
    address: string;
    whatsapp: string;
    email: string;
    telegram?: string;
    idDocumentUrl: string;
    selfieUrl?: string;
}

export interface KYCSubmissionResponse {
    kycId: string;
    status: string;
}

// PRESALE CREATION WITH KYC

export interface PresaleCreateWithKYCRequest {
    // Token config
    tokenAddress: string;
    tokenName?: string;
    tokenSymbol?: string;
    totalSupply?: string;
    presaleRate?: string;

    // Presale config
    title?: string;
    description?: string;
    tokensForSale?: string;
    softCap?: string;
    hardCap?: string;
    minBuy?: string;
    maxBuy?: string;
    startTime?: string;
    endTime?: string;

    // Liquidity
    liquidityPercent?: number;
    lockDuration?: number;

    // Chain
    chain: 'EVM' | 'SOLANA';

    // Social media
    socialMedia?: {
        telegram?: string;
        discord?: string;
        twitter?: string;
        website?: string;
    };

    // KYC
    kycId: string;
}

