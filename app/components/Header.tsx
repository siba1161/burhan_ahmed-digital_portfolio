"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '#about' }, // Changed to About as per reference flow
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm transition-all">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo Area */}
                <div className="flex items-center">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                            <span className="text-xl font-bold">D</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight">
                            Dev<span className="text-blue-600">Portfolio</span>
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden md:flex">
                    <a
                        href="mailto:contact@example.com"
                        // Reference uses a Yellow tone for the main distinctive CTA
                        className="rounded-md bg-yellow-400 px-6 py-3 text-sm font-bold text-blue-900 transition-transform hover:scale-105 hover:bg-yellow-300 shadow-md"
                    >
                        Free Consultation
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className="sr-only">Open menu</span>
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white px-4 py-6 shadow-xl">
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-gray-700 hover:text-blue-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="mailto:contact@example.com"
                            className="mt-4 inline-block w-full rounded-md bg-yellow-400 px-6 py-3 text-center text-base font-bold text-blue-900 shadow-md transition-colors hover:bg-yellow-300"
                        >
                            Free Consultation
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
