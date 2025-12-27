// SOCIAL-FI LITE - Alpha Profile Page
'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/ui/components/Card';
import { Badge } from '@/ui/components/Badge';
import { Modal } from '@/ui/components/Modal';
import { AlphaCard } from '@/ui/components/alpha/AlphaCard';
import { AlphaComments } from '@/ui/components/alpha/AlphaComments';
import { FollowButton } from '@/ui/components/alpha/FollowButton';
import {
    fetchUserProfile,
    fetchUserAlphaPosts,
    AlphaPost,
    ProfileSocialStats,
} from '@/ui/lib/api/social';

interface AlphaProfilePageProps {
    userId: string;
}

export function AlphaProfilePage({ userId }: AlphaProfilePageProps) {
    const [stats, setStats] = useState<ProfileSocialStats | null>(null);
    const [posts, setPosts] = useState<AlphaPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState<AlphaPost | null>(null);
    const [showComments, setShowComments] = useState(false);

    useEffect(() => {
        loadProfile();
    }, [userId]);

    const loadProfile = async () => {
        setIsLoading(true);
        try {
            const [profileStats, userPosts] = await Promise.all([
                fetchUserProfile(userId),
                fetchUserAlphaPosts(userId),
            ]);
            setStats(profileStats);
            setPosts(userPosts);
        } catch (error) {
            console.error('Failed to load profile:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCommentClick = (post: AlphaPost) => {
        setSelectedPost(post);
        setShowComments(true);
    };

    const handleCommentCountChange = (newCount: number) => {
        if (selectedPost) {
            setPosts((prev) =>
                prev.map((p) =>
                    p.id === selectedPost.id ? { ...p, commentCount: newCount } : p
                )
            );
            setSelectedPost({ ...selectedPost, commentCount: newCount });
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-8">
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-gray-500 mt-4">Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            {/* Profile Header */}
            <Card variant="elevated" className="mb-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                            {posts[0]?.author.username?.charAt(0).toUpperCase() || '?'}
                        </div>

                        {/* User Info */}
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {posts[0]?.author.username || 'Anonymous User'}
                                </h1>
                                {posts[0]?.author.isVerifiedBuyer && (
                                    <Badge variant="success">✓ Verified</Badge>
                                )}
                                <Badge variant="default">{posts[0]?.author.tier || 'Bronze'}</Badge>
                            </div>
                            <p className="text-gray-600 text-sm">User ID: {userId.slice(0, 8)}...</p>
                        </div>
                    </div>

                    {/* Follow Button */}
                    {posts[0] && (
                        <FollowButton
                            userId={userId}
                            initialFollowState={posts[0].author.viewerFollows}
                        />
                    )}
                </div>

                {/* Stats */}
                {stats && (
                    <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">{stats.postCount}</p>
                            <p className="text-sm text-gray-600">Posts</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-purple-600">{stats.followerCount}</p>
                            <p className="text-sm text-gray-600">Followers</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">{stats.followingCount}</p>
                            <p className="text-sm text-gray-600">Following</p>
                        </div>
                    </div>
                )}
            </Card>

            {/* User's Posts */}
            <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Alpha Posts</h2>
            </div>

            {posts.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <p className="text-gray-600">No alpha posts yet</p>
                </div>
            ) : (
                <div>
                    {posts.map((post) => (
                        <AlphaCard
                            key={post.id}
                            post={post}
                            onCommentClick={() => handleCommentClick(post)}
                        />
                    ))}
                </div>
            )}

            {/* Comments Modal */}
            <Modal
                isOpen={showComments}
                onClose={() => setShowComments(false)}
                title="Comments"
            >
                {selectedPost && (
                    <AlphaComments
                        postId={selectedPost.id}
                        initialCommentCount={selectedPost.commentCount}
                        onCommentCountChange={handleCommentCountChange}
                    />
                )}
            </Modal>
        </div>
    );
}
