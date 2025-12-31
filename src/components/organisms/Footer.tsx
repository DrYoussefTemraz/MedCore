import React from 'react';
import Link from 'next/link';
import { Icon } from '../atoms/Icon';
import { Text } from '../atoms/Text';
import { Button } from '../atoms/Button';
import { services } from '@/data/services';

const footerLinks = {
    company: [
        { href: '/about', label: 'About Us' },
        { href: '/projects', label: 'Projects' },
        { href: '/governance', label: 'Governance' },
        { href: '/contact', label: 'Contact' }
    ],
    legal: [
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' }
    ]
};

const socialLinks = [
    { href: '#', icon: 'email', label: 'LinkedIn' },
    { href: '#', icon: 'phone', label: 'Twitter' }
];

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0F172A] text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--color-secondary)]/5 rounded-full blur-[100px]" />

            {/* Newsletter CTA */}
            <div className="border-b border-white/10">
                <div className="container py-12 lg:py-14">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                        <div className="text-center lg:text-left">
                            <h3 className="text-xl lg:text-2xl font-bold mb-2">
                                Ready to elevate your healthcare organization?
                            </h3>
                            <Text variant="body" className="text-gray-400">
                                Get started with a free consultation today.
                            </Text>
                        </div>
                        <Link href="/consultation">
                            <Button variant="primary" size="lg">
                                Request Consultation
                                <Icon name="arrow-right" size={18} className="ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container py-14 lg:py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="relative w-11 h-11">
                                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                    <circle cx="24" cy="24" r="23" fill="url(#footerLogoGradient)" />
                                    <path d="M14 34V20L24 14L34 20V34H14Z" fill="white" fillOpacity="0.2" />
                                    <path d="M21 18H27V22H31V28H27V32H21V28H17V22H21V18Z" fill="white" />
                                    <defs>
                                        <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0A6EBD" />
                                            <stop offset="1" stopColor="#3AB0A2" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-white">MedCore</span>
                                <span className="text-xs text-gray-500 font-medium">Healthcare Consulting</span>
                            </div>
                        </Link>
                        <Text variant="body" className="text-gray-400 mb-6 leading-relaxed text-[0.95rem]">
                            Strategic solutions for modern healthcare. Helping organizations achieve operational excellence and deliver exceptional patient care.
                        </Text>
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-11 h-11 rounded-xl bg-white/[0.06] flex items-center justify-center hover:bg-[var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <Icon name={social.icon as 'email' | 'phone'} size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Services</h4>
                        <ul className="space-y-3.5">
                            {services.map((service) => (
                                <li key={service.id}>
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="text-gray-400 hover:text-white transition-colors text-[0.95rem] hover:translate-x-1 inline-block"
                                    >
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Company</h4>
                        <ul className="space-y-3.5">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors text-[0.95rem]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Get In Touch</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3.5">
                                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Icon name="location" size={18} className="text-[var(--color-primary)]" />
                                </div>
                                <span className="text-gray-400 text-[0.95rem] leading-relaxed">
                                    123 Healthcare Boulevard<br />
                                    Medical City, MC 12345
                                </span>
                            </li>
                            <li className="flex items-center gap-3.5">
                                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/15 flex items-center justify-center flex-shrink-0">
                                    <Icon name="phone" size={18} className="text-[var(--color-primary)]" />
                                </div>
                                <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors text-[0.95rem]">
                                    +1 (234) 567-890
                                </a>
                            </li>
                            <li className="flex items-center gap-3.5">
                                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/15 flex items-center justify-center flex-shrink-0">
                                    <Icon name="email" size={18} className="text-[var(--color-primary)]" />
                                </div>
                                <a href="mailto:info@medcore.com" className="text-gray-400 hover:text-white transition-colors text-[0.95rem]">
                                    info@medcore.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/[0.06]">
                <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <Text variant="small" className="text-gray-500">
                        © {currentYear} MedCore Healthcare Consulting. All rights reserved.
                    </Text>
                    <div className="flex gap-8">
                        {footerLinks.legal.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm text-gray-500 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
