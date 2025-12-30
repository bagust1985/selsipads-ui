import { prisma } from '../../libs/prisma';
import { UpdateKYCRequest, KYCResponse } from './kyc.types';

// KYC ENDPOINTS V0 - Service Layer
// Creator-facing KYC submission

export class KYCService {
    // ==========================================
    // GET OR CREATE KYC
    // ==========================================

    async getOrCreateKYC(userId: string): Promise<KYCResponse> {
        // Try to find existing KYC
        let kyc = await prisma.developerKYC.findUnique({
            where: { userId },
        });

        // Auto-create if missing
        if (!kyc) {
            kyc = await prisma.developerKYC.create({
                data: {
                    userId,
                    status: 'not_submitted',
                },
            });
            console.log(`[KYC] Auto-created KYC record for user ${userId}`);
        }

        return this.toKYCResponse(kyc);
    }

    // ==========================================
    // UPDATE KYC DATA
    // ==========================================

    async updateKYC(userId: string, data: UpdateKYCRequest): Promise<void> {
        // Get existing KYC
        const kyc = await prisma.developerKYC.findUnique({
            where: { userId },
        });

        if (!kyc) {
            throw new Error('KYC not found');
        }

        // Check status - can only update if not_submitted or rejected
        if (kyc.status === 'under_review') {
            throw new Error('KYC already under review');
        }

        if (kyc.status === 'approved') {
            throw new Error('KYC already approved');
        }

        // Update KYC
        await prisma.developerKYC.update({
            where: { userId },
            data: {
                fullName: data.fullName,
                nationality: data.nationality,
                idDocType: data.idDocType,
                idDocUrl: data.idDocUrl,
                selfieUrl: data.selfieUrl,
            },
        });

        console.log(`[KYC] Updated KYC for user ${userId}`);
    }

    // ==========================================
    // SUBMIT KYC FOR REVIEW
    // ==========================================

    async submitKYC(userId: string): Promise<void> {
        // Get existing KYC
        const kyc = await prisma.developerKYC.findUnique({
            where: { userId },
        });

        if (!kyc) {
            throw new Error('KYC not found');
        }

        // Check status - can only submit if not_submitted or rejected
        if (kyc.status === 'under_review') {
            throw new Error('KYC already under review');
        }

        if (kyc.status === 'approved') {
            throw new Error('KYC already approved');
        }

        // Validate required fields
        if (!kyc.fullName || !kyc.nationality || !kyc.idDocUrl) {
            throw new Error('Missing required fields');
        }

        // Update status to under_review
        await prisma.developerKYC.update({
            where: { userId },
            data: {
                status: 'under_review',
                submittedAt: new Date(),
            },
        });

        // Create audit log
        await prisma.kYCReviewLog.create({
            data: {
                kycId: kyc.id,
                adminId: userId, // Creator submitter
                action: 'submit',
                note: 'KYC submitted for review',
            },
        });

        console.log(`[KYC] Submitted KYC for review: ${kyc.id} by user ${userId}`);
    }

    // ==========================================
    // HELPERS
    // ==========================================

    private toKYCResponse(kyc: any): KYCResponse {
        return {
            status: kyc.status,
            fullName: kyc.fullName,
            nationality: kyc.nationality,
            idDocType: kyc.idDocType,
            idDocUrl: kyc.idDocUrl,
            selfieUrl: kyc.selfieUrl,
            submittedAt: kyc.submittedAt?.toISOString() || null,
            reviewedAt: kyc.reviewedAt?.toISOString() || null,
            rejectReason: kyc.rejectReason,
        };
    }
}
