// SOCIAL-FI LITE - Alpha Feed Page
'use client';

import { useState, useEffect } from 'react';
import { Tabs } from '@/ui/components/Tabs';
import { Button } from '@/ui/components/Button';
import { Modal } from '@/ui/components/Modal';
import { AlphaCard } from '@/ui/components/alpha/AlphaCard';
import { AlphaComposer } from '@/ui/components/alpha/AlphaComposer';
import { AlphaComments } from '@/ui/components/alpha/AlphaComments';
import { fetchAlphaFeed, AlphaPost } from '@/ui/lib/api/social';
import { useAuth } from '@/ui/states/auth.state';

export function AlphaFeedPage() {
    const { authState } = useAuth();
    const [activeTab, setActiveTab] = useState<'all' | 'following'>('all');
    const [posts, setPosts] = useState<AlphaPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState<AlphaPost | null>(null);
    const [showComments, setShowComments] = useState(false);

    useEffect(() => {
        loadFeed();
    }, [activeTab]);

    const loadFeed = async () => {
        setIsLoading(true);
        try {
            const data = await fetchAlphaFeed(activeTab);
            setPosts(data);
        } catch (error) {
            console.error('Failed to load feed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewPost = (newPost: AlphaPost) => {
        // Prepend new post to feed
        setPosts((prev) => [newPost, ...prev]);
    };

    const handleCommentClick = (post: AlphaPost) => {
        setSelectedPost(post);
        setShowComments(true);
    };

    const handleCommentCountChange = (newCount: number) => {
        if (selectedPost) {
            // Update comment count in feed
            setPosts((prev) =>
                prev.map((p) =>
                    p.id === selectedPost.id ? { ...p, commentCount: newCount } : p
                )
            );
            setSelectedPost({ ...selectedPost, commentCount: newCount });
        }
    };

    const tabs = [
        { id: 'all', label: 'All Alpha' },
        {
            id: 'following',
            label: 'Following',
            disabled: authState.status !== 'authenticated',
        },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Alpha Feed</h1>
                <p className="text-gray-600">
                    Share and discover alpha from the community
                </p>
            </div>

            {/* Composer (Auth Only) */}
            {authState.status === 'authenticated' ? (
                <AlphaComposer onPostCreated={handleNewPost} />
            ) : (
                <div className="mb-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Connect to Share Alpha
                        </h3>
                        <p className="text-gray-600 mb-4">
                            Connect your wallet to post, react, and comment
                        </p>
                        <Button variant="primary" size="md" isDisabled>
                            Connect Wallet
                        </Button>
                    </div>
                </div>
            )}

            {/* Tabs */}
            <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={(id: string) => setActiveTab(id as 'all' | 'following')}
                className="mb-6"
            />

            {/* Feed */}
            {isLoading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-gray-500 mt-4">Loading alpha...</p>
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <svg
                        className="mx-auto h-12 w-12 text-gray-400 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                    </svg>
                    <p className="text-gray-600 font-medium mb-2">No alpha posts yet</p>
                    {authState.status === 'authenticated' && (
                        <p className="text-sm text-gray-500">Be the first to share!</p>
                    )}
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
