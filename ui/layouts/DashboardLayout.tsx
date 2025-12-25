/**
 * DASHBOARD LAYOUT
 * UI ONLY — LAYOUT
 * 
 * Layout for dashboard pages
 * NO auth logic, NO permission checks
 * Controls structure and spacing only
 */

'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

export interface DashboardLayoutProps {
    children: React.ReactNode;
}

/**
 * DashboardLayout Component
 * Wraps dashboard pages with navbar, sidebar, and footer
 * NO auth logic, structure only
 */
export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <Navbar variant="dashboard" />

            {/* Main Container */}
            <div className="flex-1 flex">
                {/* Sidebar */}
                <Sidebar />

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden">
                    {children}
                </main>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
}
