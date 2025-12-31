'use client';

import { notFound } from 'next/navigation';
import { MainLayout } from '@/components/templates/MainLayout';
import { Button } from '@/components/atoms/Button';
import { Icon, IconName } from '@/components/atoms/Icon';
import { services } from '@/data/services';
import Link from 'next/link';
import { useState, use } from 'react';

interface PageProps {
    params: Promise<{ category: string }>;
}

// Map subcategory titles to appropriate icons
const getSubcategoryIcon = (title: string): IconName => {
    const iconMap: Record<string, IconName> = {
        'strategic': 'target',
        'operational': 'settings',
        'financial': 'trending',
        'clinical': 'stethoscope',
        'quality': 'award',
        'patient': 'heart',
        'revenue': 'trending',
        'compliance': 'shield',
        'workforce': 'users',
        'technology': 'zap',
        'facility': 'building',
        'project': 'folder',
        'governance': 'shield',
        'medical': 'stethoscope',
        'risk': 'shield',
        'accreditation': 'award',
        'policy': 'file',
        'performance': 'activity',
        'management': 'briefcase',
        'planning': 'clipboard',
        'equipment': 'settings',
        'energy': 'zap',
        'safety': 'shield',
        'construction': 'building',
        'renovation': 'building',
        'monitoring': 'activity'
    };

    const lowerTitle = title.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
        if (lowerTitle.includes(key)) {
            return icon;
        }
    }
    return 'briefcase';
};

export default function ServiceCategoryPage({ params }: PageProps) {
    const resolvedParams = use(params);
    const service = services.find((s) => s.slug === resolvedParams.category);
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);

    if (!service) {
        notFound();
    }

    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="pt-36 pb-20 lg:pt-44 lg:pb-28 bg-gradient-to-b from-[var(--color-background-alt)] via-white to-white relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-[var(--color-primary)]/[0.04] rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-[var(--color-secondary)]/[0.04] rounded-full blur-[100px]" />

                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <Link href="/services" className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/[0.06] border border-[var(--color-primary)]/10 rounded-full mb-8 hover:bg-[var(--color-primary)]/10 transition-colors animate-fade-in-down">
                            <Icon name="arrow-right" size={14} className="text-[var(--color-primary)] rotate-180" />
                            <span className="text-sm font-medium text-[var(--color-primary)]">Back to Services</span>
                        </Link>

                        {/* Icon */}
                        <div
                            className="w-24 h-24 lg:w-28 lg:h-28 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-8 animate-scale-in"
                            style={{ boxShadow: '0 16px 48px -8px rgba(10, 110, 189, 0.35)' }}
                        >
                            <Icon name={service.icon as IconName} size={48} className="text-white" strokeWidth={1.5} />
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 animate-fade-in-up">
                            {service.title}
                        </h1>

                        {/* Description */}
                        <p className="text-lg lg:text-xl text-[var(--color-muted)] max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100">
                            {service.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Subcategories Section */}
            <section className="py-20 lg:py-28">
                <div className="container">
                    {/* Section Header */}
                    <div className="text-center mb-16 lg:mb-20">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-secondary)]/[0.08] border border-[var(--color-secondary)]/10 rounded-full mb-6">
                            <Icon name="zap" size={16} className="text-[var(--color-secondary)]" />
                            <span className="text-sm font-semibold text-[var(--color-secondary)]">Specialized Services</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            What We Offer
                        </h2>
                        <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
                            Explore the specific services we offer in {service.title.toLowerCase()}.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                        {service.subcategories.map((sub, index) => {
                            const subIcon = getSubcategoryIcon(sub.title);
                            const isHovered = hoveredCard === sub.id;

                            return (
                                <div
                                    key={sub.id}
                                    className="group relative bg-white rounded-3xl p-8 lg:p-10 border border-[var(--color-border-light)] overflow-hidden transition-all duration-500 animate-fade-in-up"
                                    style={{
                                        animationDelay: `${0.1 + index * 0.1}s`,
                                        boxShadow: isHovered
                                            ? '0 24px 64px -16px rgba(10, 110, 189, 0.18)'
                                            : '0 4px 24px -8px rgba(10, 110, 189, 0.06)',
                                        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                                        borderColor: isHovered ? 'rgba(10, 110, 189, 0.12)' : undefined
                                    }}
                                    onMouseEnter={() => setHoveredCard(sub.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    {/* Hover gradient */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                                        style={{
                                            background: 'radial-gradient(circle at top left, rgba(10,110,189,0.03) 0%, transparent 50%)'
                                        }}
                                    />

                                    <div className="relative z-10">
                                        {/* Header with Icon */}
                                        <div className="flex items-start gap-5 mb-6">
                                            <div
                                                className="w-14 h-14 lg:w-16 lg:h-16 gradient-bg rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500"
                                                style={{ boxShadow: '0 8px 24px -4px rgba(10, 110, 189, 0.3)' }}
                                            >
                                                <Icon name={subIcon} size={28} className="text-white" strokeWidth={1.5} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl lg:text-2xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                                                    {sub.title}
                                                </h3>
                                                <p className="text-[var(--color-muted)] leading-relaxed">
                                                    {sub.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Benefits */}
                                        <div className="mb-8">
                                            <p className="text-sm font-semibold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
                                                <Icon name="star" size={16} className="text-[var(--color-secondary)]" />
                                                Key Benefits
                                            </p>
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {sub.benefits.map((benefit, idx) => (
                                                    <li key={idx} className="flex items-start gap-3 text-[0.9375rem] text-[var(--color-muted)]">
                                                        <div className="w-5 h-5 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <Icon name="check" size={12} className="text-[var(--color-secondary)]" strokeWidth={3} />
                                                        </div>
                                                        <span>{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* CTA Button */}
                                        <Link href="/consultation" className="block">
                                            <Button
                                                variant="primary"
                                                size="md"
                                                className="w-full sm:w-auto group-hover:shadow-lg transition-all duration-300"
                                            >
                                                <span>Request This Service</span>
                                                <Icon name="arrow-right" size={18} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 lg:py-32 gradient-bg relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

                <div className="container text-center relative z-10">
                    <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
                        Ready to Get Started with {service.title}?
                    </h2>
                    <p className="text-lg lg:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Our experts are ready to help you achieve your goals. Schedule a consultation today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/consultation">
                            <Button
                                variant="outline"
                                size="lg"
                                className="bg-white text-[var(--color-primary)] border-white hover:bg-white/95 min-w-[220px] py-5 text-lg font-semibold"
                            >
                                Schedule Consultation
                                <Icon name="arrow-right" size={20} className="ml-2" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                variant="ghost"
                                size="lg"
                                className="text-white hover:bg-white/15 border-2 border-white/40 min-w-[180px] py-5 text-lg font-semibold"
                            >
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
