import { Request, Response } from 'express';
import { SocialService } from './social.service';
import { AuthRequest } from '../../middlewares/requireSession';
import { CreateAlphaPostRequest, CreateCommentRequest } from './social.types';

// SOCIAL-FI LITE
const socialService = new SocialService();

export class SocialController {
    // ==========================================
    // ALPHA FEED
    // ==========================================

    async getAlphaFeed(req: AuthRequest, res: Response) {
        try {
            const { type, cursor, limit } = req.query;
            const viewerId = req.user?.userId;

            const posts = await socialService.getAlphaFeed(
                {
                    type: type as 'all' | 'following',
                    cursor: cursor as string,
                    limit: limit ? parseInt(limit as string) : 20,
                },
                viewerId
            );

            res.json(posts);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAlphaByTag(req: AuthRequest, res: Response) {
        try {
            const { symbol } = req.params;
            const { cursor, limit } = req.query;
            const viewerId = req.user?.userId;

            const posts = await socialService.getAlphaByTag(
                symbol,
                cursor as string,
                limit ? parseInt(limit as string) : 20,
                viewerId
            );

            res.json(posts);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // CREATE ALPHA POST
    // ==========================================

    async createAlphaPost(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { content } = req.body as CreateAlphaPostRequest;

            if (!content) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const post = await socialService.createAlphaPost(req.user.userId, content);

            res.status(201).json(post);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // REACTIONS
    // ==========================================

    async reactToPost(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { postId } = req.params;

            await socialService.reactToPost(req.user.userId, postId);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Post not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    async unreactToPost(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { postId } = req.params;

            await socialService.unreactToPost(req.user.userId, postId);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Post not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // COMMENTS
    // ==========================================

    async getComments(req: AuthRequest, res: Response) {
        try {
            const { postId } = req.params;
            const viewerId = req.user?.userId;

            const comments = await socialService.getComments(postId, viewerId);

            res.json(comments);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async createComment(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { postId } = req.params;
            const { content } = req.body as CreateCommentRequest;

            if (!content) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const comment = await socialService.createComment(
                req.user.userId,
                postId,
                content
            );

            res.status(201).json(comment);
        } catch (error: any) {
            if (error.message === 'Post not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // FOLLOW SYSTEM
    // ==========================================

    async followUser(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { userId } = req.params;

            await socialService.followUser(req.user.userId, userId);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'User not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }

    async unfollowUser(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { userId } = req.params;

            await socialService.unfollowUser(req.user.userId, userId);

            res.json({ success: true });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    // ==========================================
    // PROFILE EXTENSIONS
    // ==========================================

    async getUserProfile(req: AuthRequest, res: Response) {
        try {
            const { userId } = req.params;

            // Get social stats
            const socialStats = await socialService.getProfileSocialStats(userId);

            res.json(socialStats);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getUserAlphaPosts(req: AuthRequest, res: Response) {
        try {
            const { userId } = req.params;
            const { cursor, limit } = req.query;
            const viewerId = req.user?.userId;

            const posts = await socialService.getUserAlphaPosts(
                userId,
                cursor as string,
                limit ? parseInt(limit as string) : 20,
                viewerId
            );

            res.json(posts);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // ==========================================
    // VIEW COUNT
    // ==========================================

    async incrementView(req: Request, res: Response) {
        try {
            const { postId } = req.params;

            await socialService.incrementViewCount(postId);

            res.json({ success: true });
        } catch (error: any) {
            if (error.message === 'Post not found') {
                return res.status(404).json({ error: 'Not found' });
            }
            res.status(400).json({ error: error.message });
        }
    }
}

export const socialController = new SocialController();
