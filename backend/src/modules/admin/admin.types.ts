// ADMIN API V0 - Types
// Internal ops-only API for curated launchpad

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

export interface KYCListQuery {
    status?: 'not_submitted' | 'under_review' | 'approved' | 'rejected';
    limit?: number;
    offset?: number;
}

export interface KYCDetailResponse {
    id: string;
    userId: string;
    status: string;
    fullName?: string;
    nationality?: string;
    idDocType?: string;
    idDocUrl?: string;
    selfieUrl?: string;
    companyName?: string;
    companyDocUrl?: string;
    submittedAt?: string;
    reviewedAt?: string;
    reviewerId?: string;
    rejectReason?: string;
    user: {
        id: string;
        username: string | null;
        walletAddress: string;
    };
    reviewLogs: ReviewLog[];
}

export interface PresaleListQuery {
    status?: string;
    limit?: number;
    offset?: number;
}

export interface PresaleDetailResponse {
    presale: any;
    creator: {
        id: string;
        username: string | null;
        walletAddress: string;
    };
    kyc: {
        status: string;
    } | null;
    documents: any[];
}

export interface ReviewRequest {
    action: 'approve' | 'reject' | 'request_revision';
    note?: string;
}

export interface UserInspectionResponse {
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

export interface ReviewLog {
    id: string;
    action: string;
    note?: string;
    adminId: string;
    createdAt: string;
}

export interface AdminAuditLog {
    adminId: string;
    action: string;
    targetType: string;
    targetId: string;
    metadata: any;
    timestamp: Date;
}
