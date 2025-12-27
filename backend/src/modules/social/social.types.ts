// SOCIAL-FI LITE
export interface AlphaPostResponse {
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

export interface CreateAlphaPostRequest {
    content: string;
}

export interface FeedQueryParams {
    type?: 'all' | 'following';
    cursor?: string;
    limit?: number;
}

export interface CommentResponse {
    id: string;
    content: string;
    createdAt: string;
    author: AuthorInfo;
}

export interface CreateCommentRequest {
    content: string;
}

export interface ProfileSocialStats {
    followerCount: number;
    followingCount: number;
    postCount: number;
}
