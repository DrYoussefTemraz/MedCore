'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon, IconName } from '../atoms/Icon';
import { Button } from '../atoms/Button';

interface ServiceCardProps {
    title: string;
    description: string;
    icon: IconName;
    href: string;
    subcategories?: string[];
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
    title,
    description,
    icon,
    href,
    subcategories = []
}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="group relative bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Content */}
            <div className="relative z-10">
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon name={icon} size={24} className="text-primary group-hover:text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors duration-300">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-muted mb-6 leading-relaxed line-clamp-2 text-sm">
                    {description}
                </p>

                {/* Subcategories Preview */}
                {subcategories.length > 0 && (
                    <ul className="mb-8 space-y-2">
                        {subcategories.slice(0, 3).map((sub, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                                <Icon name="check" size={14} className="text-secondary" />
                                <span className="line-clamp-1">{sub}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* CTA */}
                <Link href={href} className="block mt-auto text-sm font-semibold text-primary hover:text-primary-dark transition-colors inline-flex items-center group/btn">
                    <span>Learn more</span>
                    <Icon name="arrow-right" size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default ServiceCard;
