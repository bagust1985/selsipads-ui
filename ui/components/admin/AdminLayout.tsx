// ADMIN - Layout Component
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { RequireAdmin } from './RequireAdmin';
import { useAuth } from '../../states/auth.state';

interface AdminLayoutProps {
    children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
    const pathname = usePathname();
    const { authState, logout } = useAuth();

    const navItems = [
        { href: '/admin', label: 'Dashboard', icon: '📊' },
        { href: '/admin/kyc', label: 'KYC Review', icon: '👤' },
        { href: '/admin/presales', label: 'Presales', icon: '🚀' },
        { href: '/admin/users', label: 'Users', icon: '👥' },
        { href: '/admin/social', label: 'Social', icon: '💬' },
        { href: '/admin/emergency', label: 'Emergency', icon: '🚨' },
    ];

    return (
        <RequireAdmin>
            <div className="min-h-screen bg-gray-50">
                {/* Top Header */}
                <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <h1 className="text-xl font-bold text-gray-900">⚙️ Admin Panel</h1>
                            <span className="text-sm text-gray-500">
                                {authState.user?.username || authState.user?.walletAddress?.slice(0, 8)}
                            </span>
                        </div>
                        <button
                            onClick={logout}
                            className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                <div className="flex">
                    {/* Sidebar */}
                    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)] sticky top-[73px]">
                        <nav className="p-4 space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                ? 'bg-blue-50 text-blue-600 font-medium'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 p-8">
                        {children}
                    </main>
                </div>
            </div>
        </RequireAdmin>
    );
}
