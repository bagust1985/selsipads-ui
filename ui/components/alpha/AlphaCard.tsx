// SOCIAL-FI LITE - Alpha Card Component
'use client';

import { useState, useEffect } from 'react';
import { Card } from '../Card';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { AlphaPost } from '../../lib/api/social';
import { reactToPost, unreactToPost, incrementViewCount } from '../../lib/api/social';
import { FollowButton } from './FollowButton';
import { useAuth } from '../../states/auth.state';

interface AlphaCardProps {
    post: AlphaPost;
    onCommentClick?: () => void;
    onUpdate?: (updatedPost: Partial<AlphaPost>) => void;
}

export function AlphaCard({ post, onCommentClick, onUpdate }: AlphaCardProps) {
    const { authState } = useAuth();
    const [reactCount, setReactCount] = useState(post.reactCount);
    const [viewerHasReacted, setViewerHasReacted] = useState(post.viewerHasReacted);
    const [isReacting, setIsReacting] = useState(false);

    // Track view on mount
    useEffect(() => {
        incrementViewCount(post.id).catch(() => {
            // Silent fail - view count is not critical
        });
    }, [post.id]);

    // Highlight $CASHTAGS
    const highlightCashtags = (content: string) => {
        const parts = content.split(/(\$\w{2,10})/g);
        return parts.map((part, i) => {
            if (part.match(/^\$\w{2,10}$/)) {
                return (
                    <span key={i} className="text-blue-600 font-semibold">
                        {part}
                    </span>
                );
            }
            return part;
        });
    };

    const handleReact = async () => {
        if (authState.status !== 'authenticated') return;

        setIsReacting(true);
        try {
            if (viewerHasReacted) {
                await unreactToPost(post.id);
                setViewerHasReacted(false);
                setReactCount(prev => prev - 1);
                onUpdate?.({ viewerHasReacted: false, reactCount: reactCount - 1 });
            } else {
                await reactToPost(post.id);
                setViewerHasReacted(true);
                setReactCount(prev => prev + 1);
                onUpdate?.({ viewerHasReacted: true, reactCount: reactCount + 1 });
            }
        } catch (error) {
            console.error('React failed:', error);
            // Silent fail as per spec
        } finally {
            setIsReacting(false);
        }
    };

    const formatTimestamp = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };

    return (
        <Card variant="elevated" className="mb-4">
            {/* Author Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {post.author.username?.charAt(0).toUpperCase() || '?'}
                    </div>

                    {/* Author Info */}
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">
                                {post.author.username || 'Anonymous'}
                            </span>
                            {post.author.isVerifiedBuyer && (
                                <Badge variant="success" className="text-xs">
                                    ✓ Verified
                                </Badge>
                            )}
                            <Badge variant="default" className="text-xs">
                                {post.author.tier}
                            </Badge>
                        </div>
                        <span className="text-sm text-gray-500">
                            {formatTimestamp(post.createdAt)}
                        </span>
                    </div>
                </div>

                {/* Follow Button */}
                <FollowButton
                    userId={post.author.id}
                    initialFollowState={post.author.viewerFollows}
                />
            </div>

            {/* Content */}
            <div className="mb-4">
                <p className="text-gray-800 text-base leading-relaxed whitespace-pre-wrap">
                    {highlightCashtags(post.content)}
                </p>
            </div>

            {/* Cashtags */}
            {post.cashtags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {post.cashtags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 bg-blue-50 text-blue-600 text-sm rounded-md font-medium"
                        >
                            ${tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                {/* React Button */}
                <button
                    onClick={handleReact}
                    disabled={authState.status !== 'authenticated' || isReacting}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${viewerHasReacted
                        ? 'text-red-600 bg-red-50'
                        : 'text-gray-600 hover:bg-gray-50'
                        } ${authState.status !== 'authenticated'
                            ? 'cursor-not-allowed opacity-50'
                            : 'cursor-pointer'
                        }`}
                >
                    <svg
                        className="w-5 h-5"
                        fill={viewerHasReacted ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                    <span className="text-sm font-medium">{reactCount}</span>
                </button>

                {/* Comment Button */}
                <button
                    onClick={onCommentClick}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
                >
                    <svg
                        className="w-5 h-5"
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
                    <span className="text-sm font-medium">{post.commentCount}</span>
                </button>

                {/* View Count */}
                <div className="flex items-center gap-2 px-3 py-1.5 text-gray-500">
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                    </svg>
                    <span className="text-sm font-medium">{post.viewCount || 0}</span>
                </div>
            </div>
        </Card>
    );
}
