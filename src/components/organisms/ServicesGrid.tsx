'use client';

import React from 'react';
import { ServiceCard } from '../molecules/ServiceCard';
import { Icon } from '../atoms/Icon';
import { services } from '@/data/services';
import { IconName } from '../atoms/Icon';

interface ServicesGridProps {
    title?: string;
    description?: string;
    limit?: number;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({
    title = 'Our Expertise',
    description = 'Comprehensive healthcare consulting services tailored to your organization\'s unique needs and goals.',
    limit
}) => {
    const displayedServices = limit ? services.slice(0, limit) : services;

    return (
        <section className="py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
            {/* Subtle background decorations */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />

            <div className="container relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full mb-6">
                        <Icon name="briefcase" size={14} className="text-primary" />
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">What We Offer</span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">
                        {title}
                    </h2>
                    <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayedServices.map((service, index) => (
                        <div
                            key={service.id}
                            className="flex animate-fade-in-up"
                            style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                        >
                            <ServiceCard
                                title={service.title}
                                description={service.description}
                                icon={service.icon as IconName}
                                href={`/services/${service.slug}`}
                                subcategories={service.subcategories.map((sub) => sub.title)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
