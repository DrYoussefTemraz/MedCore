import React from 'react';

interface TextProps {
    variant?: 'body' | 'lead' | 'small' | 'muted';
    children: React.ReactNode;
    className?: string;
    as?: 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({
    variant = 'body',
    children,
    className = '',
    as: Tag = 'p'
}) => {
    const variants = {
        body: 'text-base text-[var(--color-foreground)]',
        lead: 'text-lg md:text-xl text-[var(--color-foreground)] leading-relaxed',
        small: 'text-sm text-[var(--color-foreground)]',
        muted: 'text-base text-[var(--color-muted)]'
    };

    return (
        <Tag className={`${variants[variant]} ${className}`}>
            {children}
        </Tag>
    );
};

export default Text;
