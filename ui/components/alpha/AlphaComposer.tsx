// SOCIAL-FI LITE - Alpha Composer Component
'use client';

import { useState } from 'react';
import { Card } from '../Card';
import { Button } from '../Button';
import { createAlphaPost, AlphaPost } from '../../lib/api/social';
import { useAuth } from '../../states/auth.state';

interface AlphaComposerProps {
    onPostCreated?: (post: AlphaPost) => void;
}

const MAX_LENGTH = 500;

export function AlphaComposer({ onPostCreated }: AlphaComposerProps) {
    const { authState } = useAuth();
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Extract cashtags for preview
    const extractedCashtags = content.match(/\$(\w{2,10})/g) || [];
    const uniqueCashtags = [...new Set(extractedCashtags)];

    const handleSubmit = async () => {
        if (!content.trim() || authState.status !== 'authenticated') return;

        setIsSubmitting(true);
        setError(null);

        try {
            const newPost = await createAlphaPost(content);
            setContent('');
            onPostCreated?.(newPost);
        } catch (err: any) {
            setError(err.message || 'Failed to create post');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Don't show for guests
    if (authState.status !== 'authenticated') {
        return null;
    }

    const remainingChars = MAX_LENGTH - content.length;
    const isOverLimit = remainingChars < 0;
    const isEmpty = content.trim().length === 0;

    return (
        <Card variant="elevated" className="mb-6">
            <div className="space-y-3">
                {/* Textarea */}
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share your alpha... Use $SYMBOL to tag tokens"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all"
                    rows={4}
                    maxLength={MAX_LENGTH + 50} // Allow typing over to show error
                />

                {/* Cashtag Preview */}
                {uniqueCashtags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        <span className="text-sm text-gray-600">Tags:</span>
                        {uniqueCashtags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 bg-blue-50 text-blue-600 text-sm rounded-md font-medium"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between">
                    {/* Character Counter */}
                    <span
                        className={`text-sm ${isOverLimit
                                ? 'text-red-600 font-semibold'
                                : remainingChars < 50
                                    ? 'text-orange-600'
                                    : 'text-gray-500'
                            }`}
                    >
                        {remainingChars} characters remaining
                    </span>

                    {/* Submit Button */}
                    <Button
                        variant="primary"
                        size="md"
                        onClick={handleSubmit}
                        isLoading={isSubmitting}
                        isDisabled={isEmpty || isOverLimit}
                    >
                        Post Alpha
                    </Button>
                </div>
            </div>
        </Card>
    );
}
