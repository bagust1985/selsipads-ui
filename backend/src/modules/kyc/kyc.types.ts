// KYC ENDPOINTS V0 - Types
// Creator-facing KYC submission

export interface UpdateKYCRequest {
    fullName?: string;
    nationality?: string;
    idDocType?: string;
    idDocUrl?: string;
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
