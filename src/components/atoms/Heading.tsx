import React from 'react';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface HeadingProps {
    level?: HeadingLevel;
    children: React.ReactNode;
    className?: string;
    gradient?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({
    level = 'h2',
    children,
    className = '',
    gradient = false
}) => {
    const Tag = level;

    const sizes: Record<HeadingLevel, string> = {
        h1: 'text-4xl md:text-5xl lg:text-6xl font-bold',
        h2: 'text-3xl md:text-4xl lg:text-5xl font-bold',
        h3: 'text-2xl md:text-3xl font-semibold',
        h4: 'text-xl md:text-2xl font-semibold',
        h5: 'text-lg md:text-xl font-medium',
        h6: 'text-base md:text-lg font-medium'
    };

    return (
        <Tag
            className={`
        ${sizes[level]}
        ${gradient ? 'gradient-text' : 'text-[var(--color-foreground)]'}
        leading-tight
        ${className}
      `}
        >
            {children}
        </Tag>
    );
};

export default Heading;
