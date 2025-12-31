import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
    error,
    className = '',
    ...props
}) => {
    const baseStyles = `
    w-full px-4 py-3 rounded-lg border
    bg-white text-[var(--color-foreground)]
    placeholder-[var(--color-muted)]
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-0
    resize-none min-h-[120px]
  `;

    const stateStyles = error
        ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/30'
        : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]/30';

    return (
        <div>
            <textarea
                className={`${baseStyles} ${stateStyles} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
            )}
        </div>
    );
};

export default Textarea;
