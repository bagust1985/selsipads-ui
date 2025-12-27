// SOCIAL-FI LITE - API CLIENT
// Integration with backend Social-Fi Lite API

const API_BASE = '/api';

// ==========================================
// TYPE DEFINITIONS (matches backend exactly)
// ==========================================

export interface AlphaPost {
    id: string;
    content: string;
    cashtags: string[];
    createdAt: string;
    reactCount: number;
    commentCount: number;
    viewCount: number;
    viewerHasReacted: boolean;
    author: AuthorInfo;
}

export interface AuthorInfo {
    id: string;
    username: string | null;
    isVerifiedBuyer: boolean;
    tier: string;
    viewerFollows: boolean;
}

export interface Comment {
    id: string;
    content: string;
    createdAt: string;
    author: AuthorInfo;
}

export interface ProfileSocialStats {
    followerCount: number;
    followingCount: number;
    postCount: number;
}

// ==========================================
// ALPHA FEED
// ==========================================

export async function fetchAlphaFeed(
    type: 'all' | 'following' = 'all',
    cursor?: string,
    limit: number = 20
): Promise<AlphaPost[]> {
    const params = new URLSearchParams({
        type,
        limit: limit.toString(),
    });

    if (cursor) {
        params.append('cursor', cursor);
    }

    const response = await fetch(`${API_BASE}/alpha/feed?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch alpha feed');
    }

    return response.json();
}

export async function fetchAlphaByTag(
    symbol: string,
    cursor?: string,
    limit: number = 20
): Promise<AlphaPost[]> {
    const params = new URLSearchParams({
        limit: limit.toString(),
    });

    if (cursor) {
        params.append('cursor', cursor);
    }

    const response = await fetch(`${API_BASE}/alpha/tag/${symbol}?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch alpha for tag ${symbol}`);
    }

    return response.json();
}

// ==========================================
// CREATE ALPHA POST
// ==========================================

export async function createAlphaPost(content: string): Promise<AlphaPost> {
    const response = await fetch(`${API_BASE}/alpha`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ content }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create post');
    }

    return response.json();
}

// ==========================================
// REACTIONS
// ==========================================

export async function reactToPost(postId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/react`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to react');
    }
}

export async function unreactToPost(postId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/react`, {
        method: 'DELETE',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to unreact');
    }
}

// ==========================================
// COMMENTS
// ==========================================

export async function fetchComments(postId: string): Promise<Comment[]> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/comments`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch comments');
    }

    return response.json();
}

export async function addComment(
    postId: string,
    content: string
): Promise<Comment> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/comments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ content }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to add comment');
    }

    return response.json();
}

// ==========================================
// FOLLOW SYSTEM
// ==========================================

export async function followUser(userId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/social/follow/${userId}`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to follow user');
    }
}

export async function unfollowUser(userId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/social/follow/${userId}`, {
        method: 'DELETE',
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to unfollow user');
    }
}

// ==========================================
// VIEW COUNT
// ==========================================

export async function incrementViewCount(postId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/alpha/${postId}/view`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
        // Silent fail - view count is not critical
        console.warn('Failed to increment view count');
    }
}

// ==========================================
// PROFILE EXTENSIONS
// ==========================================

export async function fetchUserProfile(
    userId: string
): Promise<ProfileSocialStats> {
    const response = await fetch(`${API_BASE}/profile/${userId}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch user profile');
    }

    return response.json();
}

export async function fetchUserAlphaPosts(
    userId: string,
    cursor?: string,
    limit: number = 20
): Promise<AlphaPost[]> {
    const params = new URLSearchParams({
        limit: limit.toString(),
    });

    if (cursor) {
        params.append('cursor', cursor);
    }

    const response = await fetch(`${API_BASE}/profile/${userId}/alpha?${params}`, {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch user alpha posts');
    }

    return response.json();
}
