// ADMIN - Protected Route Wrapper
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../states/auth.state';

interface RequireAdminProps {
    children: React.ReactNode;
}

export function RequireAdmin({ children }: RequireAdminProps) {
    const { authState } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (authState.status === 'unauthenticated') {
            router.push('/');
        }

        // TODO: Add admin role check when role field is added to User model
        // For now, all authenticated users can access admin
        // Future: Check if user.role === 'SUPER_ADMIN' || 'OPS_ADMIN'
    }, [authState.status, router]);

    if (authState.status === 'loading') {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    if (authState.status === 'unauthenticated') {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
                    <p className="text-gray-600">Please login to access admin panel</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
