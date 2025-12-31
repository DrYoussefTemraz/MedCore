'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '../atoms/Logo';
import { Icon } from '../atoms/Icon';
import { Button } from '../atoms/Button';
import { services } from '@/data/services';

interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
    navLinks: { href: string; label: string; hasDropdown?: boolean }[];
}

export const MobileNav: React.FC<MobileNavProps> = ({
    isOpen,
    onClose,
    navLinks
}) => {
    const [expandedService, setExpandedService] = React.useState<string | null>(null);

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-[1000] lg:hidden animate-fade-in"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[400px] bg-white z-[1001] lg:hidden shadow-2xl overflow-hidden">
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
                        <Logo variant="icon" />
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-[var(--color-background-alt)] transition-colors"
                            aria-label="Close menu"
                        >
                            <Icon name="close" size={24} />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 overflow-y-auto p-4">
                        {navLinks.map((link) => (
                            <div key={link.href} className="border-b border-[var(--color-border)] last:border-0">
                                {link.hasDropdown ? (
                                    <>
                                        <button
                                            onClick={() => setExpandedService(expandedService === link.href ? null : link.href)}
                                            className="w-full flex items-center justify-between py-4 text-lg font-medium text-[var(--color-foreground)]"
                                        >
                                            {link.label}
                                            <Icon
                                                name="chevron-down"
                                                size={20}
                                                className={`transition-transform ${expandedService === link.href ? 'rotate-180' : ''}`}
                                            />
                                        </button>

                                        {/* Expanded Services */}
                                        {expandedService === link.href && (
                                            <div className="pb-4 pl-4 space-y-2 animate-fade-in">
                                                {services.map((service) => (
                                                    <Link
                                                        key={service.id}
                                                        href={`/services/${service.slug}`}
                                                        onClick={onClose}
                                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--color-background-alt)] transition-colors"
                                                    >
                                                        <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                                                            <Icon name={service.icon as 'hospital' | 'building' | 'stethoscope' | 'shield' | 'clipboard'} size={16} className="text-white" />
                                                        </div>
                                                        <span className="text-sm font-medium">{service.title}</span>
                                                    </Link>
                                                ))}
                                                <Link
                                                    href="/services"
                                                    onClick={onClose}
                                                    className="flex items-center gap-2 p-3 text-[var(--color-primary)] font-medium"
                                                >
                                                    View All Services
                                                    <Icon name="arrow-right" size={16} />
                                                </Link>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        onClick={onClose}
                                        className="block py-4 text-lg font-medium text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="p-4 border-t border-[var(--color-border)]">
                        <Link href="/consultation" onClick={onClose}>
                            <Button variant="primary" size="lg" className="w-full">
                                Request Consultation
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MobileNav;
