/**
 * FOOTER COMPONENT
 * UI ONLY — LAYOUT
 * 
 * Static footer for all layouts
 * NO backend assumptions
 */

'use client';

import React from 'react';

/**
 * Footer Component
 * Static footer with links and info
 */
export function Footer() {
    // UI ONLY — LAYOUT
    const footerLinks = {
        product: [
            { label: 'Presale', href: '/presale' },
            { label: 'Fairlaunch', href: '/fairlaunch' },
            { label: 'Vesting', href: '/vesting' },
            { label: 'Liquidity Lock', href: '/liquidity-lock' },
        ],
        resources: [
            { label: 'Documentation', href: '/docs' },
            { label: 'FAQ', href: '/faq' },
            { label: 'Support', href: '/support' },
        ],
        company: [
            { label: 'About', href: '/about' },
            { label: 'Blog', href: '/blog' },
            { label: 'Careers', href: '/careers' },
        ],
        social: [
            { label: 'Twitter', href: '#' },
            { label: 'Discord', href: '#' },
            { label: 'Telegram', href: '#' },
        ],
    };

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-white text-xl font-bold mb-4">SELSIPADS</h3>
                        <p className="text-sm">
                            Multichain launchpad platform for token presales and fairlaunches.
                        </p>
                        <p className="text-xs text-gray-500 mt-2">UI ONLY — MOCK</p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            {footerLinks.product.map((link) => (
                                <li key={link.href}>
                                    <button
                                        onClick={() => console.log('Navigate to:', link.href)}
                                        className="text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            {footerLinks.resources.map((link) => (
                                <li key={link.href}>
                                    <button
                                        onClick={() => console.log('Navigate to:', link.href)}
                                        className="text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Community</h4>
                        <ul className="space-y-2">
                            {footerLinks.social.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => console.log('Open:', link.label)}
                                        className="text-sm hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-8 border-t border-gray-800">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-sm text-gray-500">
                            © 2025 Selsipads. All rights reserved. (UI ONLY — MOCK)
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <button
                                onClick={() => console.log('Navigate to privacy')}
                                className="text-sm text-gray-500 hover:text-white transition-colors"
                            >
                                Privacy Policy
                            </button>
                            <button
                                onClick={() => console.log('Navigate to terms')}
                                className="text-sm text-gray-500 hover:text-white transition-colors"
                            >
                                Terms of Service
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
