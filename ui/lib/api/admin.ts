// ADMIN API CLIENT
// Frontend client for Admin API v0

const API_BASE = '/api/admin';

// ==========================================
// TYPES
// ==========================================

export interface DashboardOverview {
    presales: {
        draft: number;
        submitted: number;
        active: number;
    };
    users: {
        total: number;
        buyers: number;
    };
    rewards: {
        pending: number;
    };
}

export interface KYCSubmission {
    id: string;
    userId: string;
    status: string;
    fullName?: string;
    submittedAt?: string;
    user: {
        id: string;
        username: string | null;
        walletAddress: string;
    };
}

export interface KYCDetail extends KYCSubmission {
    nationality?: string;
    idDocType?: string;
    idDocUrl?: string;
    selfieUrl?: string;
    reviewedAt?: string;
    reviewerId?: string;
    rejectReason?: string;
    reviewLogs: ReviewLog[];
}

export interface PresaleItem {
    id: string;
    title?: string;
    tokenAddress?: string;
    status: string;
    ownerId: string;
    createdAt: string;
}

export interface PresaleDetail {
    presale: any;
    creator: {
        id: string;
        username: string | null;
        walletAddress: string;
    };
    kyc: {
        status: string;
    } | null;
    documents: DocumentItem[];
}

export interface DocumentItem {
    id: string;
    presaleId: string;
    type: string;
    status: string;
    fileUrl?: string;
    createdAt: string;
}

export interface UserInspection {
    user: {
        id: string;
        username: string | null;
        walletAddress: string;
        createdAt: string;
    };
    kyc: {
        status: string;
    } | null;
    presales: {
        created: number;
        joined: number;
    };
    referrals: number;
    xp: number;
}

export interface AlphaPostItem {
    id: string;
    userId: string;
    content: string;
    createdAt: string;
}

export interface ReviewLog {
    id: string;
    action: string;
    note?: string;
    adminId: string;
    createdAt: string;
}

export interface ReviewRequest {
    action: 'approve' | 'reject' | 'request_revision';
    note?: string;
}

// ==========================================
// DASHBOARD
// ==========================================

export async function getDashboardOverview(): Promise<DashboardOverview> {
    const response = await fetch(`${API_BASE}/overview`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch dashboard overview');
    }

    return response.json();
}

// ==========================================
// KYC MANAGEMENT
// ==========================================

export async function listKYC(status?: string): Promise<KYCSubmission[]> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);

    const response = await fetch(`${API_BASE}/kyc?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch KYC list');
    }

    return response.json();
}

export async function getKYCDetail(kycId: string): Promise<KYCDetail> {
    const response = await fetch(`${API_BASE}/kyc/${kycId}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch KYC detail');
    }

    return response.json();
}

export async function reviewKYC(kycId: string, review: ReviewRequest): Promise<void> {
    const response = await fetch(`${API_BASE}/kyc/${kycId}/review`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(review),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to review KYC');
    }
}

// ==========================================
// PRESALE REVIEW
// ==========================================

export async function listPresales(status?: string): Promise<PresaleItem[]> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);

    const response = await fetch(`${API_BASE}/presales?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch presales');
    }

    return response.json();
}

export async function getPresaleDetail(presaleId: string): Promise<PresaleDetail> {
    const response = await fetch(`${API_BASE}/presales/${presaleId}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch presale detail');
    }

    return response.json();
}

export async function reviewPresale(presaleId: string, review: ReviewRequest): Promise<void> {
    const response = await fetch(`${API_BASE}/presales/${presaleId}/review`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(review),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to review presale');
    }
}

export async function pausePresale(presaleId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/presales/${presaleId}/pause`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to pause presale');
    }
}

// ==========================================
// DOCUMENT REVIEW
// ==========================================

export async function listDocuments(presaleId: string): Promise<DocumentItem[]> {
    const response = await fetch(`${API_BASE}/presales/${presaleId}/documents`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch documents');
    }

    return response.json();
}

export async function reviewDocument(documentId: string, review: ReviewRequest): Promise<void> {
    const response = await fetch(`${API_BASE}/documents/${documentId}/review`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(review),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to review document');
    }
}

// ==========================================
// USER INSPECTION
// ==========================================

export async function inspectUser(userId: string): Promise<UserInspection> {
    const response = await fetch(`${API_BASE}/users/${userId}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to inspect user');
    }

    return response.json();
}

// ==========================================
// SOCIAL MODERATION
// ==========================================

export async function listAlphaPosts(limit?: number): Promise<AlphaPostItem[]> {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());

    const response = await fetch(`${API_BASE}/alpha/posts?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch alpha posts');
    }

    return response.json();
}

export async function hideAlphaPost(postId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/hide`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to hide post');
    }
}

// ==========================================
// EMERGENCY CONTROLS
// ==========================================

export async function setEmergencyLock(enabled: boolean): Promise<void> {
    const response = await fetch(`${API_BASE}/emergency/lock`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ enabled }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to set emergency lock');
    }
}

export async function getEmergencyLockStatus(): Promise<{ enabled: boolean }> {
    const response = await fetch(`${API_BASE}/emergency/lock`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to get emergency lock status');
    }

    return response.json();
}
