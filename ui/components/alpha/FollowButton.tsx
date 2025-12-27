// SOCIAL-FI LITE - Follow Button Component
'use client';

import { useState } from 'react';
import { Button } from '../Button';
import { followUser, unfollowUser } from '../../lib/api/social';
import { useAuth } from '../../states/auth.state';

interface FollowButtonProps {
    userId: string;
    initialFollowState: boolean;
    onFollowChange?: (isFollowing: boolean) => void;
}

export function FollowButton({
    userId,
    initialFollowState,
    onFollowChange,
}: FollowButtonProps) {
    const { authState } = useAuth();
    const [isFollowing, setIsFollowing] = useState(initialFollowState);
    const [isLoading, setIsLoading] = useState(false);

    // Disable if viewing own profile
    const isSelf = authState.user?.id === userId;

    const handleToggleFollow = async () => {
        if (authState.status !== 'authenticated' || isSelf) return;

        setIsLoading(true);
        try {
            if (isFollowing) {
                await unfollowUser(userId);
                setIsFollowing(false);
                onFollowChange?.(false);
            } else {
                await followUser(userId);
                setIsFollowing(true);
                onFollowChange?.(true);
            }
        } catch (error) {
            console.error('Follow toggle failed:', error);
            // Silent fail as per spec
        } finally {
            setIsLoading(false);
        }
    };

    // Don't show for own profile
    if (isSelf) {
        return null;
    }

    // Guest CTA
    if (authState.status !== 'authenticated') {
        return (
            <Button
                variant="outline"
                size="sm"
                isDisabled
            >
                Follow
            </Button>
        );
    }

    return (
        <Button
            variant={isFollowing ? 'secondary' : 'primary'}
            size="sm"
            isLoading={isLoading}
            onClick={handleToggleFollow}
        >
            {isFollowing ? 'Following' : 'Follow'}
        </Button>
    );
}
