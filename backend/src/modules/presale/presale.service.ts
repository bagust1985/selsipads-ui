import { prisma } from '../../libs/prisma';
import { ethers } from 'ethers';
import { Connection, PublicKey } from '@solana/web3.js';
import {
    CreatePresaleRequest,
    UpdatePresaleRequest,
    ReviewPresaleRequest,
    TokenMetadata,
    PresaleResponse,
    BrowsePresalesQuery,
} from './presale.types';

// PRESALE V0 - Service Layer
// Curated, admin-gated presale system

const ERC20_ABI = [
    'function name() view returns (string)',
    'function symbol() view returns (string)',
    'function decimals() view returns (uint8)',
    'function totalSupply() view returns (uint256)',
];

export class PresaleService {
    // ==========================================
    // TOKEN METADATA FETCH
    // ==========================================

    async fetchTokenMetadata(
        chain: 'EVM' | 'SOLANA',
        tokenAddress: string
    ): Promise<TokenMetadata> {
        if (chain === 'EVM') {
            return this.fetchEVMTokenMetadata(tokenAddress);
        } else {
            return this.fetchSolanaTokenMetadata(tokenAddress);
        }
    }

    private async fetchEVMTokenMetadata(
        tokenAddress: string
    ): Promise<TokenMetadata> {
        try {
            // Use public RPC (can be configured via env)
            const provider = new ethers.JsonRpcProvider(
                process.env.EVM_RPC_URL || 'https://eth.llamarpc.com'
            );

            console.log(`[PRESALE] Fetching EVM token metadata for: ${tokenAddress}`);

            const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);

            const [name, symbol, decimals, totalSupply] = await Promise.all([
                contract.name(),
                contract.symbol(),
                contract.decimals(),
                contract.totalSupply(),
            ]);

            console.log(`[PRESALE] Token metadata fetched: ${symbol} (${name})`);

            return {
                name,
                symbol,
                decimals: Number(decimals),
                totalSupply: totalSupply.toString(),
            };
        } catch (error: any) {
            console.error('[PRESALE] Failed to fetch EVM token metadata:', error.message);
            throw new Error(`Failed to fetch EVM token metadata: ${error.message}`);
        }
    }

    private async fetchSolanaTokenMetadata(
        tokenAddress: string
    ): Promise<TokenMetadata> {
        try {
            const connection = new Connection(
                process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com'
            );

            const mintPubkey = new PublicKey(tokenAddress);
            const mintInfo = await connection.getParsedAccountInfo(mintPubkey);

            if (!mintInfo.value || !('parsed' in mintInfo.value.data)) {
                throw new Error('Invalid token address');
            }

            const parsed = mintInfo.value.data.parsed;
            const info = parsed.info;

            return {
                name: info.symbol || 'Unknown',
                symbol: info.symbol || 'UNKNOWN',
                decimals: info.decimals,
                totalSupply: info.supply,
            };
        } catch (error) {
            throw new Error('Failed to fetch Solana token metadata');
        }
    }

    // ==========================================
    // CREATE PRESALE DRAFT
    // ==========================================

    async createPresaleDraft(
        userId: string,
        data: CreatePresaleRequest
    ): Promise<{ presaleId: string }> {
        // Fetch token metadata
        const tokenMetadata = await this.fetchTokenMetadata(
            data.chain,
            data.tokenAddress
        );

        // Create presale draft
        const presale = await prisma.presale.create({
            data: {
                ownerId: userId,
                title: `${tokenMetadata.symbol} Presale`,
                status: 'draft',
                chain: data.chain,
                tokenAddress: data.tokenAddress,
                tokenName: tokenMetadata.name,
                tokenSymbol: tokenMetadata.symbol,
                tokenDecimals: tokenMetadata.decimals,
                tokenTotalSupply: tokenMetadata.totalSupply,
            },
        });

        console.log(`[PRESALE] Created draft: ${presale.id} by ${userId}`);

        return { presaleId: presale.id };
    }

    // ==========================================
    // UPDATE PRESALE DRAFT
    // ==========================================

    async updatePresaleDraft(
        userId: string,
        presaleId: string,
        data: UpdatePresaleRequest
    ): Promise<void> {
        // Check ownership and status
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
        });

        if (!presale) {
            throw new Error('Not found');
        }

        if (presale.ownerId !== userId) {
            throw new Error('Forbidden');
        }

        if (presale.status !== 'draft') {
            throw new Error('Can only update draft presales');
        }

        // Update presale
        await prisma.presale.update({
            where: { id: presaleId },
            data: {
                title: data.title,
                description: data.description,
                tokensForSale: data.tokensForSale,
                softCap: data.softCap,
                hardCap: data.hardCap,
                minBuy: data.minBuy,
                maxBuy: data.maxBuy,
                startTime: data.startTime ? new Date(data.startTime) : undefined,
                endTime: data.endTime ? new Date(data.endTime) : undefined,
                lockDuration: data.lockDuration,
            },
        });

        console.log(`[PRESALE] Updated draft: ${presaleId} by ${userId}`);
    }

    // ==========================================
    // SUBMIT FOR REVIEW
    // ==========================================

    async submitForReview(userId: string, presaleId: string): Promise<void> {
        // Check ownership and status
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
            include: {
                documents: true,
            },
        });

        if (!presale) {
            throw new Error('Not found');
        }

        if (presale.ownerId !== userId) {
            throw new Error('Forbidden');
        }

        if (presale.status !== 'draft') {
            throw new Error('Presale already submitted');
        }

        // Check KYC status
        const kyc = await prisma.developerKYC.findUnique({
            where: { userId },
        });

        if (!kyc || kyc.status === 'not_submitted') {
            throw new Error('KYC not submitted');
        }

        // Check required documents
        if (presale.documents.length === 0) {
            throw new Error('At least one document required');
        }

        // Validate presale parameters
        this.validatePresaleParameters(presale);

        // Update status to submitted
        await prisma.presale.update({
            where: { id: presaleId },
            data: { status: 'submitted' },
        });

        console.log(`[PRESALE] Submitted for review: ${presaleId} by ${userId}`);
    }

    // ==========================================
    // VALIDATION
    // ==========================================

    private validatePresaleParameters(presale: any): void {
        // Check required fields
        if (!presale.tokensForSale) throw new Error('tokensForSale required');
        if (!presale.softCap) throw new Error('softCap required');
        if (!presale.hardCap) throw new Error('hardCap required');
        if (!presale.minBuy) throw new Error('minBuy required');
        if (!presale.maxBuy) throw new Error('maxBuy required');
        if (!presale.startTime) throw new Error('startTime required');
        if (!presale.endTime) throw new Error('endTime required');

        // Validate amounts
        const tokensForSale = BigInt(presale.tokensForSale);
        const totalSupply = BigInt(presale.tokenTotalSupply || '0');
        const softCap = BigInt(presale.softCap);
        const hardCap = BigInt(presale.hardCap);
        const minBuy = BigInt(presale.minBuy);
        const maxBuy = BigInt(presale.maxBuy);

        if (tokensForSale <= 0n) throw new Error('Invalid tokensForSale');
        if (tokensForSale > totalSupply) {
            throw new Error('tokensForSale exceeds totalSupply');
        }

        if (softCap >= hardCap) throw new Error('softCap must be less than hardCap');
        if (minBuy >= maxBuy) throw new Error('minBuy must be less than maxBuy');

        // Validate dates
        const now = new Date();
        const startTime = new Date(presale.startTime);
        const endTime = new Date(presale.endTime);

        if (startTime <= now) throw new Error('startTime must be in the future');
        if (endTime <= startTime) throw new Error('endTime must be after startTime');
    }

    // ==========================================
    // ADMIN REVIEW
    // ==========================================

    async reviewPresale(
        adminId: string,
        presaleId: string,
        data: ReviewPresaleRequest
    ): Promise<void> {
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
            include: {
                documents: true,
            },
        });

        if (!presale) {
            throw new Error('Not found');
        }

        if (presale.status !== 'submitted') {
            throw new Error('Presale not in submitted status');
        }

        if (data.action === 'approve') {
            // Check KYC approved
            const kyc = await prisma.developerKYC.findUnique({
                where: { userId: presale.ownerId },
            });

            if (!kyc || kyc.status !== 'approved') {
                throw new Error('KYC not approved');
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

            console.log(`[PRESALE] Approved: ${presaleId} by admin ${adminId}`);
        } else {
            // Reject presale
            await prisma.presale.update({
                where: { id: presaleId },
                data: { status: 'rejected' },
            });

            console.log(
                `[PRESALE] Rejected: ${presaleId} by admin ${adminId}, note: ${data.note}`
            );
        }
    }

    // ==========================================
    // PUBLIC BROWSE
    // ==========================================

    async browsePresales(query: BrowsePresalesQuery): Promise<PresaleResponse[]> {
        const { status, limit = 20, offset = 0 } = query;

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

        return presales.map(this.toPresaleResponse);
    }

    // ==========================================
    // PUBLIC DETAIL
    // ==========================================

    async getPresaleDetail(presaleId: string): Promise<PresaleResponse> {
        const presale = await prisma.presale.findUnique({
            where: { id: presaleId },
        });

        if (!presale) {
            throw new Error('Not found');
        }

        return this.toPresaleResponse(presale);
    }

    // ==========================================
    // HELPERS
    // ==========================================

    private toPresaleResponse(presale: any): PresaleResponse {
        return {
            id: presale.id,
            ownerId: presale.ownerId,
            status: presale.status,
            chain: presale.chain,
            tokenAddress: presale.tokenAddress,
            tokenMetadata: presale.tokenName
                ? {
                    name: presale.tokenName,
                    symbol: presale.tokenSymbol,
                    decimals: presale.tokenDecimals,
                    totalSupply: presale.tokenTotalSupply,
                }
                : undefined,
            title: presale.title,
            description: presale.description,
            tokensForSale: presale.tokensForSale,
            softCap: presale.softCap,
            hardCap: presale.hardCap,
            minBuy: presale.minBuy,
            maxBuy: presale.maxBuy,
            startTime: presale.startTime?.toISOString(),
            endTime: presale.endTime?.toISOString(),
            lockDuration: presale.lockDuration,
            createdAt: presale.createdAt.toISOString(),
            updatedAt: presale.updatedAt.toISOString(),
        };
    }

    // ==========================================
    // KYC SUBMISSION
    // ==========================================

    async submitKYC(
        userId: string,
        data: import('./presale.types').KYCSubmissionRequest
    ): Promise<{ kycId: string; status: string }> {
        // Check if KYC already exists
        const existingKYC = await prisma.developerKYC.findUnique({
            where: { userId },
        });

        if (existingKYC) {
            // Update existing KYC
            const updated = await prisma.developerKYC.update({
                where: { userId },
                data: {
                    fullName: data.fullName,
                    nationality: data.address, // Using address field as nationality for now
                    idDocUrl: data.idDocumentUrl,
                    selfieUrl: data.selfieUrl,
                    status: 'under_review',
                    submittedAt: new Date(),
                },
            });

            console.log(`[KYC] Updated KYC: ${updated.id} for user ${userId}`);

            return { kycId: updated.id, status: updated.status };
        } else {
            // Create new KYC
            const kyc = await prisma.developerKYC.create({
                data: {
                    userId,
                    fullName: data.fullName,
                    nationality: data.address,
                    idDocUrl: data.idDocumentUrl,
                    selfieUrl: data.selfieUrl,
                    status: 'under_review',
                    submittedAt: new Date(),
                },
            });

            console.log(`[KYC] Created KYC: ${kyc.id} for user ${userId}`);

            return { kycId: kyc.id, status: kyc.status };
        }
    }

    // ==========================================
    // CREATE PRESALE WITH KYC
    // ==========================================

    async createPresaleWithKYC(
        userId: string,
        data: import('./presale.types').PresaleCreateWithKYCRequest
    ): Promise<{ presaleId: string; status: string }> {
        // Verify KYC exists and is approved
        const kyc = await prisma.developerKYC.findUnique({
            where: { id: data.kycId },
        });

        if (!kyc || kyc.userId !== userId) {
            throw new Error('Invalid KYC');
        }

        if (kyc.status !== 'approved') {
            throw new Error('KYC must be approved before creating presale');
        }

        // Fetch token metadata
        const tokenMetadata = await this.fetchTokenMetadata(
            data.chain,
            data.tokenAddress
        );

        // Create presale
        const presale = await prisma.presale.create({
            data: {
                ownerId: userId,
                title: data.title || `${tokenMetadata.symbol} Presale`,
                description: data.description,
                status: 'submitted', // Directly to submitted since KYC is approved
                chain: data.chain,
                tokenAddress: data.tokenAddress,
                tokenName: data.tokenName || tokenMetadata.name,
                tokenSymbol: data.tokenSymbol || tokenMetadata.symbol,
                tokenDecimals: tokenMetadata.decimals,
                tokenTotalSupply: data.totalSupply || tokenMetadata.totalSupply,
                tokensForSale: data.tokensForSale,
                softCap: data.softCap,
                hardCap: data.hardCap,
                minBuy: data.minBuy,
                maxBuy: data.maxBuy,
                startTime: data.startTime ? new Date(data.startTime) : undefined,
                endTime: data.endTime ? new Date(data.endTime) : undefined,
                lockDuration: data.lockDuration,
            },
        });

        console.log(`[PRESALE] Created with KYC: ${presale.id} by ${userId}`);

        return { presaleId: presale.id, status: presale.status };
    }
}

