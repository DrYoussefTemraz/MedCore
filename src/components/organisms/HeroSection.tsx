'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    description: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
    showStats?: boolean;
}

const stats = [
    { value: '500+', label: 'Projects Delivered', icon: 'folder' as const },
    { value: '98%', label: 'Client Satisfaction', icon: 'star' as const },
    { value: '50+', label: 'Healthcare Partners', icon: 'users' as const },
    { value: '15+', label: 'Years of Excellence', icon: 'award' as const }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
    title,
    subtitle,
    description,
    primaryCta,
    secondaryCta,
    showStats = true
}) => {
    return (
        <section className="relative min-h-[100vh] flex items-center overflow-hidden pt-24 md:pt-28 lg:pt-32">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/healthcareplan.jpg"
                    alt="Modern Hospital Facility Render"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                {/* Balanced overlay: light but enough for text readability */}
                <div className="absolute inset-0 bg-white/50 bg-gradient-to-b from-white/70 via-white/30 to-white/80" />
            </div>

            {/* Animated gradient orbs */}
            <div className="absolute top-[5%] right-[10%] w-[600px] h-[600px] rounded-full bg-primary/[0.04] blur-[120px] animate-pulse-soft" />
            <div className="absolute bottom-[5%] left-[5%] w-[700px] h-[700px] rounded-full bg-secondary/[0.04] blur-[140px] animate-pulse-soft" style={{ animationDelay: '2s' }} />

            {/* Content */}
            <div className="container relative z-10 pt-32 pb-32 lg:pt-48 lg:pb-40">
                <div className="w-full text-center">
                    {/* Subtitle Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-xl rounded-full mb-8 animate-fade-in-down border border-gray-200 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                        </span>
                        <span className="text-xs font-semibold tracking-wide uppercase text-primary">{subtitle}</span>
                    </div>

                    {/* Title */}
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.15] mb-6 animate-fade-in-up tracking-tight text-gray-900">
                            {title.split(' ').map((word, index) => (
                                <span key={index}>
                                    {index >= 2 && index <= 3 ? (
                                        <span className="gradient-text">{word} </span>
                                    ) : (
                                        word + ' '
                                    )}
                                </span>
                            ))}
                        </h1>

                        {/* Description */}
                        <p className="text-lg lg:text-xl text-gray-700 font-medium mb-16 lg:mb-20 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-100">
                            {description}
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-8 justify-center mb-36 lg:mb-48 animate-fade-in-up delay-200">
                            {primaryCta && (
                                <Link href={primaryCta.href}>
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="!rounded-lg px-10 py-10 text-xl font-bold shadow-xl min-w-[280px] !bg-gradient-to-r !from-primary !to-secondary hover:scale-105 transition-transform"
                                    >
                                        {primaryCta.label}
                                        <Icon name="arrow-right" size={20} className="ml-2" />
                                    </Button>
                                </Link>
                            )}
                            {secondaryCta && (
                                <Link href={secondaryCta.href}>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="!rounded-lg px-10 py-10 text-xl font-bold min-w-[280px] !border-2 !border-primary/30 hover:!border-secondary shadow-sm hover:shadow-xl !bg-white/80 hover:!bg-gradient-to-r hover:!from-primary hover:!to-secondary !text-primary hover:!text-white transition-all duration-300 transform hover:-translate-y-1"
                                    >
                                        {secondaryCta.label}
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Stats - Full Container Width */}
                    {showStats && (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 animate-fade-in-up delay-300">
                            {stats.map((stat, index) => (
                                <div key={index} className="group">
                                    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/40 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-lg">
                                        <div className="w-12 h-12 mb-5 mx-auto rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <Icon name={stat.icon} size={24} className="text-primary group-hover:text-white" />
                                        </div>
                                        <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                                            {stat.value}
                                        </div>
                                        <p className="text-xs lg:text-sm text-muted font-bold uppercase tracking-widest">
                                            {stat.label}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Scroll Indicator - Positioned under cards */}
                    <div className="mt-16 lg:mt-20 flex justify-center animate-bounce transition-opacity cursor-pointer">
                        <div className="w-9 h-14 rounded-full border-[3px] border-primary/40 flex justify-center pt-3 bg-white/40 backdrop-blur-sm shadow-sm ring-4 ring-primary/5">
                            <div className="w-2 h-3.5 bg-primary rounded-full animate-scroll-dot" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
