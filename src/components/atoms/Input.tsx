import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
    error,
    icon,
    className = '',
    ...props
}) => {
    const baseStyles = `
    w-full px-4 py-3 rounded-lg border
    bg-white text-[var(--color-foreground)]
    placeholder-[var(--color-muted)]
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-0
  `;

    const stateStyles = error
        ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/30'
        : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]/30';

    return (
        <div className="relative">
            {icon && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                    {icon}
                </span>
            )}
            <input
                className={`${baseStyles} ${stateStyles} ${icon ? 'pl-12' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
            )}
        </div>
    );
};

export default Input;
