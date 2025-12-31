'use client';

import React from 'react';
import {
    Building2,
    Stethoscope,
    Shield,
    ClipboardList,
    FolderKanban,
    Heart,
    Users,
    Phone,
    Mail,
    MapPin,
    Clock,
    Calendar,
    Check,
    ChevronDown,
    ChevronRight,
    ArrowRight,
    Menu,
    X,
    Star,
    Award,
    Target,
    TrendingUp,
    FileText,
    Settings,
    Briefcase,
    Globe,
    Zap,
    Activity
} from 'lucide-react';

export type IconName =
    | 'hospital'
    | 'stethoscope'
    | 'shield'
    | 'clipboard'
    | 'folder'
    | 'heart'
    | 'users'
    | 'phone'
    | 'email'
    | 'location'
    | 'clock'
    | 'calendar'
    | 'check'
    | 'chevron-down'
    | 'chevron-right'
    | 'arrow-right'
    | 'menu'
    | 'close'
    | 'star'
    | 'award'
    | 'target'
    | 'trending'
    | 'file'
    | 'settings'
    | 'briefcase'
    | 'globe'
    | 'zap'
    | 'activity'
    | 'building';

interface IconProps {
    name: IconName;
    size?: number;
    className?: string;
    strokeWidth?: number;
}

const iconMap = {
    hospital: Building2,
    stethoscope: Stethoscope,
    shield: Shield,
    clipboard: ClipboardList,
    folder: FolderKanban,
    heart: Heart,
    users: Users,
    phone: Phone,
    email: Mail,
    location: MapPin,
    clock: Clock,
    calendar: Calendar,
    check: Check,
    'chevron-down': ChevronDown,
    'chevron-right': ChevronRight,
    'arrow-right': ArrowRight,
    menu: Menu,
    close: X,
    star: Star,
    award: Award,
    target: Target,
    trending: TrendingUp,
    file: FileText,
    settings: Settings,
    briefcase: Briefcase,
    globe: Globe,
    zap: Zap,
    activity: Activity,
    building: Building2,
};

export const Icon: React.FC<IconProps> = ({
    name,
    size = 24,
    className = '',
    strokeWidth = 2
}) => {
    const IconComponent = iconMap[name];

    if (!IconComponent) {
        console.warn(`Icon "${name}" not found`);
        return null;
    }

    return (
        <IconComponent
            size={size}
            className={className}
            strokeWidth={strokeWidth}
        />
    );
};

export default Icon;
