'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItemProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    hasDropdown?: boolean;
    isOpen?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}

export const NavItem: React.FC<NavItemProps> = ({
    href,
    children,
    className = '',
    onClick,
    hasDropdown = false,
    isOpen = false,
    onMouseEnter,
    onMouseLeave
}) => {
    const pathname = usePathname();
    const isActive = pathname === href || pathname.startsWith(href + '/');

    return (
        <div
            className="relative"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <Link
                href={href}
                onClick={onClick}
                className={`
          inline-flex items-center gap-2 px-8 py-6
          text-sm font-bold tracking-wider uppercase
          transition-all duration-300 rounded-lg
          ${isActive
                        ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md scale-105'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                    }
          ${className}
        `}
            >
                {children}
                {hasDropdown && (
                    <svg
                        className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M19 9l-7 7-7-7" />
                    </svg>
                )}
            </Link>
        </div>
    );
};

export default NavItem;
