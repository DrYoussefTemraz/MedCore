'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '../atoms/Logo';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { NavItem } from '../molecules/NavItem';

import { services } from '@/data/services';
import MobileNav from './MobileNav';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services', hasDropdown: true },
    { href: '/projects', label: 'Projects' },
    { href: '/governance', label: 'Governance' },
    { href: '/contact', label: 'Contact' }
];

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header
                className={`
          fixed top-0 left-0 right-0 z-[999]
          transition-all duration-300
          ${isScrolled
                        ? 'bg-white/80 backdrop-blur-xl shadow-lg py-3'
                        : 'bg-transparent py-5 lg:py-6'
                    }
        `}
            >
                <div className="container flex items-center">
                    {/* Logo Area */}
                    <div className="flex-1 flex items-center">
                        <Logo />
                    </div>

                    {/* Desktop Navigation - Centralized and Stretched */}
                    <nav className="hidden lg:flex items-center gap-10 xl:gap-12">
                        {navLinks.map((link) => (
                            <div key={link.href} className="relative">
                                <NavItem
                                    href={link.href}
                                    hasDropdown={link.hasDropdown}
                                    isOpen={link.hasDropdown && isServicesOpen}
                                    onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                                    onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
                                    className="text-sm font-semibold tracking-wide uppercase transition-all hover:tracking-widest"
                                >
                                    {link.label}
                                </NavItem>

                                {/* Mega Menu for Services */}
                                {link.hasDropdown && isServicesOpen && (
                                    <div
                                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                                        onMouseEnter={() => setIsServicesOpen(true)}
                                        onMouseLeave={() => setIsServicesOpen(false)}
                                    >
                                        <div className="bg-white rounded-2xl shadow-2xl border border-[var(--color-border)] p-6 w-[800px] animate-fade-in">
                                            <div className="grid grid-cols-3 gap-6">
                                                {services.map((service) => (
                                                    <Link
                                                        key={service.id}
                                                        href={`/services/${service.slug}`}
                                                        className="group p-4 rounded-xl hover:bg-[var(--color-background-alt)] transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center group-hover:scale-110 transition-transform">
                                                                <Icon name={service.icon as 'hospital' | 'building' | 'stethoscope' | 'shield' | 'clipboard'} size={20} className="text-white" />
                                                            </div>
                                                            <span className="font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
                                                                {service.title}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-[var(--color-muted)] line-clamp-2">
                                                            {service.description}
                                                        </p>
                                                    </Link>
                                                ))}
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                                                <Link
                                                    href="/services"
                                                    className="flex items-center gap-2 text-[var(--color-primary)] font-medium hover:gap-4 transition-all"
                                                >
                                                    View All Services
                                                    <Icon name="arrow-right" size={16} />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* CTA Button & Mobile Menu Toggle */}
                    <div className="flex-1 flex items-center justify-end gap-4">
                        <Link href="/consultation" className="hidden md:block">
                            <Button variant="primary" size="md" className="!rounded-lg !bg-gradient-to-r !from-primary !to-secondary px-10 py-8 text-lg font-bold shadow-xl hover:scale-105 transition-transform min-w-[240px]">
                                Request Consultation
                            </Button>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-background-alt)] transition-colors"
                            aria-label="Open menu"
                        >
                            <Icon name="menu" size={28} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation */}
            <MobileNav
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                navLinks={navLinks}
            />
        </>
    );
};

export default Navbar;
