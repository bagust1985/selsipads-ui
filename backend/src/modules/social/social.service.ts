import { prisma } from '../../libs/prisma';
import {
    AlphaPostResponse,
    AuthorInfo,
    CommentResponse,
    FeedQueryParams,
    ProfileSocialStats,
} from './social.types';

// SOCIAL-FI LITE
export class SocialService {
    // ==========================================
    // HELPER METHODS
    // ==========================================

    /**
     * Extract cashtags from content using regex /\$(\w{2,10})/g
     * Returns uppercase, deduplicated array
     */
    private extractCashtags(content: string): string[] {
        const regex = /\$(\w{2,10})/g;
        const matches = content.matchAll(regex);
        const tags = Array.from(matches, (m) => m[1].toUpperCase());
        return [...new Set(tags)]; // Deduplicate
    }

    /**
     * Get author info with tier and verified buyer status
     * Uses existing services (read-only)
     */
    private async getAuthorInfo(
        userId: string,
        viewerId?: string
    ): Promise<AuthorInfo> {
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new Error('User not found');
        }

        // Get tier from XP (read-only aggregation)
        const totalXP = await prisma.xPRecord.aggregate({
            where: { userId },
            _sum: { points: true },
        });

        const xpPoints = totalXP._sum.points || 0;

        // Get tier based on XP (read-only from Tier table)
        const tiers = await prisma.tier.findMany({
            orderBy: { minXP: 'desc' },
        });

        let tierName = 'Bronze';
        for (const tier of tiers) {
            if (xpPoints >= tier.minXP) {
                tierName = tier.name;
                break;
            }
        }

        // Check if verified buyer (has participated in presales)
        const presaleCount = await prisma.presaleParticipant.count({
            where: { userId },
        });
        const isVerifiedBuyer = presaleCount > 0;

        // Check if viewer follows this user
        let viewerFollows = false;
        if (viewerId) {
            const follow = await prisma.follow.findUnique({
                where: {
                    followerId_followingId: {
                        followerId: viewerId,
                        followingId: userId,
                    },
                },
            });
            viewerFollows = !!follow;
        }

        return {
            id: user.id,
            username: user.username,
            isVerifiedBuyer,
            tier: tierName,
            viewerFollows,
        };
    }

    /**
     * Enrich post with viewer-specific state
     */
    private async enrichPostWithViewerState(
        post: any,
        viewerId?: string
    ): Promise<AlphaPostResponse> {
        const author = await this.getAuthorInfo(post.userId, viewerId);

        let viewerHasReacted = false;
        if (viewerId) {
            const reaction = await prisma.alphaReaction.findUnique({
                where: {
                    postId_userId: {
                        postId: post.id,
                        userId: viewerId,
                    },
                },
            });
            viewerHasReacted = !!reaction;
        }

        return {
            id: post.id,
            content: post.content,
            cashtags: post.cashtags,
            createdAt: post.createdAt.toISOString(),
            reactCount: post.reactCount,
            commentCount: post.commentCount,
            viewCount: post.viewCount || 0,
            viewerHasReacted,
            author,
        };
    }

    // ==========================================
    // ALPHA FEED
    // ==========================================

    async getAlphaFeed(
        params: FeedQueryParams,
        viewerId?: string
    ): Promise<AlphaPostResponse[]> {
        const { type = 'all', cursor, limit = 20 } = params;

        // Build where clause
        let where: any = {};

        if (type === 'following' && viewerId) {
            // Get users that viewer follows
            const follows = await prisma.follow.findMany({
                where: { followerId: viewerId },
                select: { followingId: true },
            });
            const followingIds = follows.map((f) => f.followingId);

            if (followingIds.length === 0) {
                return []; // Not following anyone
            }

            where.userId = { in: followingIds };
        }

        // Cursor-based pagination
        if (cursor) {
            const [createdAt, id] = cursor.split('_');
            where.OR = [
                { createdAt: { lt: new Date(createdAt) } },
                {
                    createdAt: new Date(createdAt),
                    id: { lt: id },
                },
            ];
        }

        const posts = await prisma.alphaPost.findMany({
            where,
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            take: limit,
        });

        return Promise.all(
            posts.map((post) => this.enrichPostWithViewerState(post, viewerId))
        );
    }

    async getAlphaByTag(
        symbol: string,
        cursor?: string,
        limit = 20,
        viewerId?: string
    ): Promise<AlphaPostResponse[]> {
        const upperSymbol = symbol.toUpperCase();

        let where: any = {
            cashtags: { has: upperSymbol },
        };

        // Cursor-based pagination
        if (cursor) {
            const [createdAt, id] = cursor.split('_');
            where.OR = [
                { createdAt: { lt: new Date(createdAt) } },
                {
                    createdAt: new Date(createdAt),
                    id: { lt: id },
                },
            ];
        }

        const posts = await prisma.alphaPost.findMany({
            where,
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            take: limit,
        });

        return Promise.all(
            posts.map((post) => this.enrichPostWithViewerState(post, viewerId))
        );
    }

    // ==========================================
    // CREATE ALPHA POST
    // ==========================================

    async createAlphaPost(
        userId: string,
        content: string
    ): Promise<AlphaPostResponse> {
        if (!content || content.trim().length === 0) {
            throw new Error('Content cannot be empty');
        }

        if (content.length > 500) {
            throw new Error('Content too long (max 500 characters)');
        }

        const cashtags = this.extractCashtags(content);

        const post = await prisma.alphaPost.create({
            data: {
                userId,
                content: content.trim(),
                cashtags,
            },
        });

        return this.enrichPostWithViewerState(post, userId);
    }

    // ==========================================
    // REACTIONS
    // ==========================================

    async reactToPost(userId: string, postId: string): Promise<void> {
        // Check if post exists
        const post = await prisma.alphaPost.findUnique({
            where: { id: postId },
        });

        if (!post) {
            throw new Error('Post not found');
        }

        // Use transaction to ensure consistency
        await prisma.$transaction(async (tx) => {
            // Upsert reaction (idempotent)
            await tx.alphaReaction.upsert({
                where: {
                    postId_userId: {
                        postId,
                        userId,
                    },
                },
                create: {
                    postId,
                    userId,
                },
                update: {}, // Already exists, do nothing
            });

            // Increment counter only if reaction was created
            const reactionCount = await tx.alphaReaction.count({
                where: { postId },
            });

            await tx.alphaPost.update({
                where: { id: postId },
                data: { reactCount: reactionCount },
            });
        });
    }

    async unreactToPost(userId: string, postId: string): Promise<void> {
        // Check if post exists
        const post = await prisma.alphaPost.findUnique({
            where: { id: postId },
        });

        if (!post) {
            throw new Error('Post not found');
        }

        // Use transaction to ensure consistency
        await prisma.$transaction(async (tx) => {
            // Delete reaction if exists
            await tx.alphaReaction.deleteMany({
                where: {
                    postId,
                    userId,
                },
            });

            // Update counter
            const reactionCount = await tx.alphaReaction.count({
                where: { postId },
            });

            await tx.alphaPost.update({
                where: { id: postId },
                data: { reactCount: reactionCount },
            });
        });
    }

    // ==========================================
    // COMMENTS
    // ==========================================

    async getComments(
        postId: string,
        viewerId?: string
    ): Promise<CommentResponse[]> {
        const comments = await prisma.alphaComment.findMany({
            where: { postId },
            orderBy: { createdAt: 'asc' },
        });

        return Promise.all(
            comments.map(async (comment) => {
                const author = await this.getAuthorInfo(comment.userId, viewerId);
                return {
                    id: comment.id,
                    content: comment.content,
                    createdAt: comment.createdAt.toISOString(),
                    author,
                };
            })
        );
    }

    async createComment(
        userId: string,
        postId: string,
        content: string
    ): Promise<CommentResponse> {
        if (!content || content.trim().length === 0) {
            throw new Error('Content cannot be empty');
        }

        if (content.length > 300) {
            throw new Error('Comment too long (max 300 characters)');
        }

        // Check if post exists
        const post = await prisma.alphaPost.findUnique({
            where: { id: postId },
        });

        if (!post) {
            throw new Error('Post not found');
        }

        // Use transaction to ensure consistency
        const comment = await prisma.$transaction(async (tx) => {
            const newComment = await tx.alphaComment.create({
                data: {
                    postId,
                    userId,
                    content: content.trim(),
                },
            });

            // Increment comment count
            await tx.alphaPost.update({
                where: { id: postId },
                data: {
                    commentCount: { increment: 1 },
                },
            });

            return newComment;
        });

        const author = await this.getAuthorInfo(userId, userId);

        return {
            id: comment.id,
            content: comment.content,
            createdAt: comment.createdAt.toISOString(),
            author,
        };
    }

    // ==========================================
    // FOLLOW SYSTEM
    // ==========================================

    async followUser(followerId: string, followingId: string): Promise<void> {
        // Prevent self-follow
        if (followerId === followingId) {
            throw new Error('Cannot follow yourself');
        }

        // Check if target user exists
        const targetUser = await prisma.user.findUnique({
            where: { id: followingId },
        });

        if (!targetUser) {
            throw new Error('User not found');
        }

        // Create follow (unique constraint prevents duplicates)
        await prisma.follow.upsert({
            where: {
                followerId_followingId: {
                    followerId,
                    followingId,
                },
            },
            create: {
                followerId,
                followingId,
            },
            update: {}, // Already following
        });
    }

    async unfollowUser(followerId: string, followingId: string): Promise<void> {
        await prisma.follow.deleteMany({
            where: {
                followerId,
                followingId,
            },
        });
    }

    // ==========================================
    // PROFILE EXTENSIONS
    // ==========================================

    async getProfileSocialStats(userId: string): Promise<ProfileSocialStats> {
        const [followerCount, followingCount, postCount] = await Promise.all([
            prisma.follow.count({ where: { followingId: userId } }),
            prisma.follow.count({ where: { followerId: userId } }),
            prisma.alphaPost.count({ where: { userId } }),
        ]);

        return {
            followerCount,
            followingCount,
            postCount,
        };
    }

    async getUserAlphaPosts(
        userId: string,
        cursor?: string,
        limit = 20,
        viewerId?: string
    ): Promise<AlphaPostResponse[]> {
        let where: any = { userId };

        // Cursor-based pagination
        if (cursor) {
            const [createdAt, id] = cursor.split('_');
            where.OR = [
                { createdAt: { lt: new Date(createdAt) } },
                {
                    createdAt: new Date(createdAt),
                    id: { lt: id },
                },
            ];
        }

        const posts = await prisma.alphaPost.findMany({
            where,
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            take: limit,
        });

        return Promise.all(
            posts.map((post) => this.enrichPostWithViewerState(post, viewerId))
        );
    }

    // ==========================================
    // VIEW COUNT
    // ==========================================

    async incrementViewCount(postId: string): Promise<void> {
        // Check if post exists
        const post = await prisma.alphaPost.findUnique({
            where: { id: postId },
        });

        if (!post) {
            throw new Error('Post not found');
        }

        // Increment view count
        await prisma.alphaPost.update({
            where: { id: postId },
            data: {
                viewCount: { increment: 1 },
            },
        });
    }
}
