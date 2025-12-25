/**
 * PUBLIC LAYOUT
 * UI ONLY — LAYOUT
 * 
 * Layout for public pages (presale list, detail, etc.)
 * NO auth logic, NO permission checks
 * Controls structure and spacing only
 */

'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface PublicLayoutProps {
    children: React.ReactNode;
}

/**
 * PublicLayout Component
 * Wraps public pages with navbar and footer
 * NO auth logic, structure only
 */
export function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <Navbar variant="public" />

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
