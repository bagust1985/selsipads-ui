// KYC API CLIENT
// Frontend client for KYC submission using new /api/kyc endpoints

const API_BASE = '/api/kyc';

// ==========================================
// TYPES
// ==========================================

export interface KYCData {
    fullName: string;
    address: string;
    whatsapp: string;
    email: string;
    telegram?: string;
    idDocumentUrl: string;
    selfieUrl?: string;
}

export interface KYCResponse {
    status: string;
    fullName?: string | null;
    nationality?: string | null;
    idDocType?: string | null;
    idDocUrl?: string | null;
    selfieUrl?: string | null;
    submittedAt?: string | null;
    reviewedAt?: string | null;
    rejectReason?: string | null;
}

// ==========================================
// GET MY KYC (AUTO-CREATE)
// ==========================================

export async function getMyKYC(): Promise<KYCResponse> {
    const response = await fetch(`${API_BASE}/me`, {
        credentials: 'include',
    });

    if (!response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch KYC');
        } else {
            if (response.status === 401) {
                throw new Error('Please login first');
            }
            throw new Error(`Server error: ${response.status}`);
        }
    }

    return response.json();
}

// ==========================================
// UPDATE MY KYC
// ==========================================

export async function updateMyKYC(data: Partial<KYCData>): Promise<void> {
    const response = await fetch(`${API_BASE}/me`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update KYC');
        } else {
            if (response.status === 401) {
                throw new Error('Please login first');
            }
            throw new Error(`Server error: ${response.status}`);
        }
    }
}

// ==========================================
// SUBMIT MY KYC
// ==========================================

export async function submitMyKYC(): Promise<void> {
    const response = await fetch(`${API_BASE}/submit`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to submit KYC');
        } else {
            if (response.status === 401) {
                throw new Error('Please login first');
            }
            throw new Error(`Server error: ${response.status}`);
        }
    }
}

// ==========================================
// FILE UPLOAD (Still using presale endpoint)
// ==========================================

export async function uploadKYCDocument(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/presale/kyc/upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
    });

    if (!response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to upload document');
        } else {
            if (response.status === 401) {
                throw new Error('Please login first to upload documents');
            }
            throw new Error(`Server error: ${response.status}`);
        }
    }

    const data = await response.json();
    return data.fileUrl;
}

// ==========================================
// LEGACY - For backward compatibility
// ==========================================

export async function submitKYC(data: KYCData): Promise<{ kycId: string; status: string }> {
    // Map frontend fields to backend fields
    // Frontend: address, whatsapp, email, idDocumentUrl
    // Backend: nationality, idDocUrl (whatsapp/email stored in separate fields)

    await updateMyKYC({
        fullName: data.fullName,
        nationality: data.address, // Map address to nationality
        idDocUrl: data.idDocumentUrl, // Map idDocumentUrl to idDocUrl
        selfieUrl: data.selfieUrl,
    });

    // Then submit
    await submitMyKYC();

    // Return mock response for compatibility
    return { kycId: 'pending', status: 'under_review' };
}
