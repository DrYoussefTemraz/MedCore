import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    error?: string;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({
    error,
    options,
    placeholder = 'Select an option',
    className = '',
    ...props
}) => {
    const baseStyles = `
    w-full px-4 py-3 rounded-lg border
    bg-white text-[var(--color-foreground)]
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-0
    cursor-pointer appearance-none
    bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')]
    bg-[length:1.5rem] bg-[right_0.5rem_center] bg-no-repeat
    pr-10
  `;

    const stateStyles = error
        ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/30'
        : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]/30';

    return (
        <div>
            <select
                className={`${baseStyles} ${stateStyles} ${className}`}
                {...props}
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
            )}
        </div>
    );
};

export default Select;
