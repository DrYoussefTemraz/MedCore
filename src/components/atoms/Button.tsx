import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    children,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = `
        inline-flex items-center justify-center font-semibold rounded-xl
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        active:scale-[0.98]
    `;

    const variants = {
        primary: `
            bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white
            hover:from-[var(--color-primary-dark)] hover:to-[var(--color-primary)]
            focus:ring-[var(--color-primary)]/50
            shadow-[0_4px_16px_-2px_rgba(10,110,189,0.35)]
            hover:shadow-[0_8px_24px_-4px_rgba(10,110,189,0.45)]
            hover:-translate-y-0.5
        `,
        secondary: `
            bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-secondary-dark)] text-white
            hover:from-[var(--color-secondary-dark)] hover:to-[var(--color-secondary)]
            focus:ring-[var(--color-secondary)]/50
            shadow-[0_4px_16px_-2px_rgba(58,176,162,0.35)]
            hover:shadow-[0_8px_24px_-4px_rgba(58,176,162,0.45)]
            hover:-translate-y-0.5
        `,
        outline: `
            border-2 border-[var(--color-primary)] text-[var(--color-primary)]
            hover:bg-[var(--color-primary)] hover:text-white
            focus:ring-[var(--color-primary)]/50
            hover:-translate-y-0.5
            bg-transparent
        `,
        ghost: `
            text-[var(--color-primary)]
            hover:bg-[var(--color-primary)]/8
            focus:ring-[var(--color-primary)]/50
        `
    };

    const sizes = {
        sm: 'px-5 py-2.5 text-sm gap-1.5',
        md: 'px-7 py-3.5 text-base gap-2',
        lg: 'px-9 py-4.5 text-lg gap-2.5'
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span>Processing...</span>
                </span>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;
