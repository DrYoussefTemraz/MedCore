import React from 'react';
import Link from 'next/link';

interface LogoProps {
    variant?: 'full' | 'icon';
    className?: string;
}

export const Logo: React.FC<LogoProps> = ({
    variant = 'full',
    className = ''
}) => {
    return (
        <Link href="/" className={`flex items-center gap-3 ${className}`}>
            {/* Logo Icon - Medical Cross with Building */}
            <div className="relative w-10 h-10 md:w-12 md:h-12">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    {/* Shield/Circle Background */}
                    <circle cx="24" cy="24" r="23" fill="url(#logoGradient)" />

                    {/* Building Silhouette */}
                    <path d="M14 34V20L24 14L34 20V34H14Z" fill="white" fillOpacity="0.2" />

                    {/* Medical Cross */}
                    <path d="M21 18H27V22H31V28H27V32H21V28H17V22H21V18Z" fill="white" />

                    {/* Gradient Definition */}
                    <defs>
                        <linearGradient id="logoGradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#0A6EBD" />
                            <stop offset="1" stopColor="#3AB0A2" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* Logo Text */}
            {variant === 'full' && (
                <div className="flex flex-col">
                    <span className="text-xl md:text-2xl font-bold gradient-text">
                        MedCore
                    </span>
                    <span className="text-xs md:text-sm text-[var(--color-muted)] -mt-1">
                        Healthcare Consulting
                    </span>
                </div>
            )}
        </Link>
    );
};

export default Logo;
