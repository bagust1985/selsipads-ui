import { prisma } from '../../libs/prisma';
import {
    DashboardOverview,
    KYCListQuery,
    KYCDetailResponse,
    PresaleListQuery,
    PresaleDetailResponse,
    ReviewRequest,
    UserInspectionResponse,
    AdminAuditLog,
} from './admin.types';

// ADMIN API V0 - Service Layer
// Internal ops-only API for curated launchpad

// Global emergency lock state (in-memory for now)
let EMERGENCY_LOCK_ENABLED = false;

export class AdminService {
    // ==========================================
    // AUDIT LOGGING
    // ==========================================

    private logAdminAction(log: AdminAuditLog): void {
        // Structured JSON logging to console
        // Future: Store in dedicated audit table or external service
        console.log('[ADMIN_AUDIT]', JSON.stringify({
            ...log,
            timestamp: log.timestamp.toISOString(),
        }));
    }

    // ==========================================
    // DASHBOARD
    // ==========================================

    async getDashboardOverview(): Promise<DashboardOverview> {
        const [
            draftPresales,
            submittedPresales,
            activePresales,
            totalUsers,
            buyers,
            pendingRewards,
        ] = await Promise.all([
            prisma.presale.count({ where: { status: 'draft' } }),
            prisma.presale.count({ where: { status: 'submitted' } }),
            prisma.presale.count({ where: { status: 'active' } }),
            prisma.user.count(),
            prisma.presaleParticipant.groupBy({
                by: ['userId'],
                _count: true,
            }).then((result) => result.length),
            prisma.reward.aggregate({
                where: { status: 'pending' },
                _sum: { amount: true },
            }).then((result) => result._sum.amount || 0),
        ]);

        return {
            presales: {
                draft: draftPresales,
                submitted: submittedPresales,
                active: activePresales,
            },
            users: {
                total: totalUsers,
                buyers,
            },
            rewards: {
                pending: pendingRewards,
            },
        };
    }

    // ==========================================
    // KYC MANAGEMENT
    // ==========================================

    async listKYC(query: KYCListQuery) {
        const { status, limit = 50, offset = 0 } = query;

        const where: any = {};
        if (status) {
            where.status = status;
        }

        const kycs = await prisma.developerKYC.findMany({
            where,
            take: limit,
            skip: offset,
            orderBy: { submittedAt: 'desc' },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        walletAddress: true,
                    },
                },
            },
        });

        return kycs;
    }

    async getKYCDetail(kycId: string): Promise<KYCDetailResponse> {
        const kyc = await prisma.developerKYC.findUnique({
            where: { id: kycId },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        walletAddress: true,
                    },
                },
                reviewLogs: {
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!kyc) {
            throw new Error('KYC not found');
        }

        return {
            id: kyc.id,
            userId: kyc.userId,
            status: kyc.status,
            fullName: kyc.fullName || undefined,
            nationality: kyc.nationality || undefined,
            idDocType: kyc.idDocType || undefined,
            idDocUrl: kyc.idDocUrl || undefined,
            selfieUrl: kyc.selfieUrl || undefined,
            companyName: kyc.companyName || undefined,
            companyDocUrl: kyc.companyDocUrl || undefined,
            submittedAt: kyc.submittedAt?.toISOString(),
            reviewedAt: kyc.reviewedAt?.toISOString(),
            reviewerId: kyc.reviewerId || undefined,
            rejectReason: kyc.rejectReason || undefined,
            user: kyc.user,
            reviewLogs: kyc.reviewLogs.map((log) => ({
                id: log.id,
                action: log.action,
                note: log.note || undefined,
                adminId: log.adminId,
                createdAt: log.createdAt.toISOString(),
            })),
        };
    }

    async reviewKYC(
        adminId: string,
        kycId: string,
        review: ReviewRequest
    ): Promise<void> {
        const kyc = await prisma.developerKYC.findUnique({
            where: { id: kycId },
        });

        if (!kyc) {
            throw new Error('KYC not found');
        }

        if (kyc.status !== 'under_review') {
            throw new Error('Can only review KYC in under_review status');
        }

        let newStatus: string;
        if (review.action === 'approve') {
            newStatus = 'approved';
        } else if (review.action === 'reject') {
            newStatus = 'rejected';
        } else {
            newStatus = 'not_submitted'; // request_revision
        }

        // Update KYC
        await prisma.developerKYC.update({
            where: { id: kycId },
            data: {
                status: newStatus as any,
                reviewedAt: new Date(),
                reviewerId: adminId,
                rejectReason: review.action === 'reject' ? review.note : null,
            },
        });

        // Log review
        await prisma.kYCReviewLog.create({
            data: {
                kycId,
                action: review.action,
                note: review.note,
                adminId,
            },
        });

        // Audit log
        this.logAdminAction({
            adminId,
            action: `kyc_${review.action}`,
            targetType: 'kyc',
            targetId: kycId,
            metadata: { note: review.note, newStatus },
            timestamp: new Date(),
        });
    }

    // ==========================================
    // PRESALE REVIEW
    // ==========================================

    async listPresales(query: PresaleListQuery) {
        const { status, limit = 50, offset = 0 } = query;

        const where: any = {};
        if (status) {
            where.status = status;
        }

        const presales = await prisma.presale.findMany({
            where,
            take: limit,
            skip: offset,
            orderBy: { createdAt: 'desc' },
        });

        return presales;
    }

    async getPresaleDetail(presaleId: string): Promise<PresaleDetailResponse> {
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
            include: {
                documents: true,
            },
        });

        if (!presale) {
            throw new Error('Presale not found');
        }

        // Get creator info
        const creator = await prisma.user.findUnique({
            where: { id: presale.ownerId },
            select: {
                id: true,
                username: true,
                walletAddress: true,
            },
        });

        // Get KYC status
        const kyc = await prisma.developerKYC.findUnique({
            where: { userId: presale.ownerId },
            select: { status: true },
        });

        return {
            presale,
            creator: creator!,
            kyc,
            documents: presale.documents,
        };
    }

    async reviewPresale(
        adminId: string,
        presaleId: string,
        review: ReviewRequest
    ): Promise<void> {
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
            include: { documents: true },
        });

        if (!presale) {
            throw new Error('Presale not found');
        }

        if (presale.status !== 'submitted') {
            throw new Error('Can only review presale in submitted status');
        }

        if (review.action === 'approve') {
            // Check KYC approved
            const kyc = await prisma.developerKYC.findUnique({
                where: { userId: presale.ownerId },
            });

            if (!kyc || kyc.status !== 'approved') {
                throw new Error('KYC must be approved');
            }

            // Check all documents approved
            const unapprovedDocs = presale.documents.filter(
                (doc) => doc.status !== 'approved'
            );

            if (unapprovedDocs.length > 0) {
                throw new Error('All documents must be approved');
            }

            // Approve presale
            await prisma.presale.update({
                where: { id: presaleId },
                data: { status: 'ready_to_launch' },
            });

            this.logAdminAction({
                adminId,
                action: 'presale_approve',
                targetType: 'presale',
                targetId: presaleId,
                metadata: { note: review.note },
                timestamp: new Date(),
            });
        } else {
            // Reject presale
            await prisma.presale.update({
                where: { id: presaleId },
                data: { status: 'rejected' },
            });

            this.logAdminAction({
                adminId,
                action: 'presale_reject',
                targetType: 'presale',
                targetId: presaleId,
                metadata: { note: review.note },
                timestamp: new Date(),
            });
        }
    }

    async pausePresale(adminId: string, presaleId: string): Promise<void> {
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
        });

        if (!presale) {
            throw new Error('Presale not found');
        }

        // TODO: Add paused flag to schema
        // For now, just log the action
        this.logAdminAction({
            adminId,
            action: 'presale_pause',
            targetType: 'presale',
            targetId: presaleId,
            metadata: {},
            timestamp: new Date(),
        });
    }

    // ==========================================
    // DOCUMENT REVIEW
    // ==========================================

    async listDocuments(presaleId: string) {
        const documents = await prisma.projectDocument.findMany({
            where: { presaleId },
            orderBy: { createdAt: 'desc' },
        });

        return documents;
    }

    async reviewDocument(
        adminId: string,
        documentId: string,
        review: ReviewRequest
    ): Promise<void> {
        const document = await prisma.projectDocument.findUnique({
            where: { id: documentId },
        });

        if (!document) {
            throw new Error('Document not found');
        }

        let newStatus: string;
        if (review.action === 'approve') {
            newStatus = 'approved';
        } else if (review.action === 'reject') {
            newStatus = 'rejected';
        } else {
            newStatus = 'submitted'; // request_revision
        }

        // Update document
        await prisma.projectDocument.update({
            where: { id: documentId },
            data: {
                status: newStatus as any,
                reviewedAt: new Date(),
                reviewerId: adminId,
                rejectReason: review.action === 'reject' ? review.note : null,
            },
        });

        // Log review
        await prisma.projectDocReviewLog.create({
            data: {
                documentId,
                action: review.action,
                note: review.note,
                adminId,
            },
        });

        // Audit log
        this.logAdminAction({
            adminId,
            action: `document_${review.action}`,
            targetType: 'document',
            targetId: documentId,
            metadata: { note: review.note, newStatus },
            timestamp: new Date(),
        });
    }

    // ==========================================
    // USER INSPECTION (READ-ONLY)
    // ==========================================

    async inspectUser(userId: string): Promise<UserInspectionResponse> {
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new Error('User not found');
        }

        // Get KYC
        const kyc = await prisma.developerKYC.findUnique({
            where: { userId },
            select: { status: true },
        });

        // Get presales created
        const presalesCreated = await prisma.presale.count({
            where: { ownerId: userId },
        });

        // Get presales joined
        const presalesJoined = await prisma.presaleParticipant.count({
            where: { userId },
        });

        // Get referrals
        const referrals = await prisma.referral.count({
            where: { referrerId: userId },
        });

        // Get XP
        const xpResult = await prisma.xPRecord.aggregate({
            where: { userId },
            _sum: { points: true },
        });

        return {
            user: {
                id: user.id,
                username: user.username,
                walletAddress: user.walletAddress,
                createdAt: user.createdAt.toISOString(),
            },
            kyc,
            presales: {
                created: presalesCreated,
                joined: presalesJoined,
            },
            referrals,
            xp: xpResult._sum.points || 0,
        };
    }

    // ==========================================
    // SOCIAL MODERATION
    // ==========================================

    async listAlphaPosts(limit: number = 50) {
        const posts = await prisma.alphaPost.findMany({
            take: limit,
            orderBy: { createdAt: 'desc' },
        });

        return posts;
    }

    async hideAlphaPost(adminId: string, postId: string): Promise<void> {
        const post = await prisma.alphaPost.findUnique({
            where: { id: postId },
        });

        if (!post) {
            throw new Error('Post not found');
        }

        // TODO: Add hidden flag to schema
        // For now, just log the action
        this.logAdminAction({
            adminId,
            action: 'alpha_hide',
            targetType: 'alpha_post',
            targetId: postId,
            metadata: {},
            timestamp: new Date(),
        });
    }

    // ==========================================
    // EMERGENCY CONTROLS
    // ==========================================

    async setEmergencyLock(adminId: string, enabled: boolean): Promise<void> {
        EMERGENCY_LOCK_ENABLED = enabled;

        this.logAdminAction({
            adminId,
            action: 'emergency_lock',
            targetType: 'system',
            targetId: 'global',
            metadata: { enabled },
            timestamp: new Date(),
        });
    }

    getEmergencyLockStatus(): boolean {
        return EMERGENCY_LOCK_ENABLED;
    }
}
