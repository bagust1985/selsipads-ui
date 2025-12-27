// SOCIAL-FI LITE - Alpha Comments Component
'use client';

import { useState, useEffect } from 'react';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { fetchComments, addComment, Comment } from '../../lib/api/social';
import { useAuth } from '../../states/auth.state';

interface AlphaCommentsProps {
    postId: string;
    initialCommentCount: number;
    onCommentCountChange?: (newCount: number) => void;
}

export function AlphaComments({
    postId,
    initialCommentCount,
    onCommentCountChange,
}: AlphaCommentsProps) {
    const { authState } = useAuth();
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadComments();
    }, [postId]);

    const loadComments = async () => {
        setIsLoading(true);
        try {
            const data = await fetchComments(postId);
            setComments(data);
        } catch (err) {
            console.error('Failed to load comments:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!newComment.trim() || authState.status !== 'authenticated') return;

        setIsSubmitting(true);
        setError(null);

        try {
            const comment = await addComment(postId, newComment);
            setComments((prev) => [...prev, comment]);
            setNewComment('');
            onCommentCountChange?.(comments.length + 1);
        } catch (err: any) {
            setError(err.message || 'Failed to add comment');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatTimestamp = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        return date.toLocaleString();
    };

    return (
        <div className="space-y-4">
            {/* Comments List */}
            {isLoading ? (
                <div className="text-center py-4 text-gray-500">Loading comments...</div>
            ) : comments.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                    No comments yet. Be the first to comment!
                </div>
            ) : (
                <div className="space-y-3">
                    {comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                            {/* Avatar */}
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                {comment.author.username?.charAt(0).toUpperCase() || '?'}
                            </div>

                            {/* Comment Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-sm text-gray-900">
                                        {comment.author.username || 'Anonymous'}
                                    </span>
                                    {comment.author.isVerifiedBuyer && (
                                        <Badge variant="success" className="text-xs">
                                            ✓
                                        </Badge>
                                    )}
                                    <Badge variant="default" className="text-xs">
                                        {comment.author.tier}
                                    </Badge>
                                    <span className="text-xs text-gray-500">
                                        {formatTimestamp(comment.createdAt)}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
                                    {comment.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Comment Form */}
            <div className="border-t border-gray-200 pt-4">
                {authState.status === 'authenticated' ? (
                    <div className="space-y-2">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add a comment..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none text-sm"
                            rows={3}
                            maxLength={300}
                        />

                        {error && (
                            <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                                {error}
                            </div>
                        )}

                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">
                                {300 - newComment.length} characters remaining
                            </span>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleSubmit}
                                isLoading={isSubmitting}
                                isDisabled={!newComment.trim()}
                            >
                                Comment
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-4">
                        <p className="text-sm text-gray-600 mb-2">
                            Connect your wallet to comment
                        </p>
                        <Button variant="outline" size="sm" isDisabled>
                            Connect Wallet
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
