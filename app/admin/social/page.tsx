// ADMIN - Social Moderation Page
'use client';

import { useState, useEffect } from 'react';
import { AdminLayout } from '@/ui/components/admin/AdminLayout';
import { listAlphaPosts, hideAlphaPost, AlphaPostItem } from '@/ui/lib/api/admin';
import { Button } from '@/ui/components/Button';

export default function AdminSocialPage() {
    const [posts, setPosts] = useState<AlphaPostItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const data = await listAlphaPosts(50);
            setPosts(data);
        } catch (err) {
            console.error('Failed to load posts:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleHide = async (postId: string) => {
        if (!confirm('Hide this post? (Soft hide - logged only)')) return;

        try {
            await hideAlphaPost(postId);
            alert('Post hidden (action logged)');
        } catch (err: any) {
            alert(err.message);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Social Moderation</h1>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading posts...</p>
                    </div>
                ) : posts.length === 0 ? (
                    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                        <p className="text-gray-600">No posts found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {posts.map((post) => (
                            <div key={post.id} className="bg-white rounded-lg border border-gray-200 p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <p className="text-gray-900 mb-2">{post.content}</p>
                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <span>Post ID: {post.id.slice(0, 8)}...</span>
                                            <span>User ID: {post.userId.slice(0, 8)}...</span>
                                            <span>{new Date(post.createdAt).toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleHide(post.id)}
                                    >
                                        Hide
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Note */}
                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                        ⚠️ Hide action is currently logged only (soft hide). Add `hidden` field to AlphaPost model for actual hiding.
                    </p>
                </div>
            </div>
        </AdminLayout>
    );
}
