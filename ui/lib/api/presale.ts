// PRESALE API CLIENT
// Frontend client for Presale v0 (Curated Launchpad)

const API_BASE = '/api/presale';

// ==========================================
// TYPES
// ==========================================

export interface CreatePresaleDraftRequest {
    chain: 'EVM' | 'SOLANA';
    tokenAddress: string;
}

export interface UpdatePresaleDraftRequest {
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

export interface TokenMetadata {
    name: string;
    symbol: string;
    decimals: number;
    totalSupply: string;
}

export interface PresaleResponse {
    id: string;
    ownerId: string;
    status: 'draft' | 'submitted' | 'rejected' | 'ready_to_launch' | 'active';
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

// ==========================================
// CREATE DRAFT
// ==========================================

export async function createPresaleDraft(
    data: CreatePresaleDraftRequest
): Promise<{ presaleId: string }> {
    const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create presale draft');
    }

    return response.json();
}

// ==========================================
// UPDATE DRAFT
// ==========================================

export async function updatePresaleDraft(
    presaleId: string,
    data: UpdatePresaleDraftRequest
): Promise<void> {
    const response = await fetch(`${API_BASE}/${presaleId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update presale draft');
    }
}

// ==========================================
// SUBMIT FOR REVIEW
// ==========================================

export async function submitPresale(presaleId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/${presaleId}/submit`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to submit presale');
    }
}

// ==========================================
// GET DETAIL
// ==========================================

export async function getPresaleDetail(presaleId: string): Promise<PresaleResponse> {
    const response = await fetch(`${API_BASE}/${presaleId}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch presale detail');
    }

    return response.json();
}

// ==========================================
// BROWSE PRESALES
// ==========================================

export async function browsePresales(params?: {
    status?: string;
    limit?: number;
    offset?: number;
}): Promise<PresaleResponse[]> {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.append('status', params.status);
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.offset) searchParams.append('offset', params.offset.toString());

    const response = await fetch(`${API_BASE}?${searchParams}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch presales');
    }

    return response.json();
}
