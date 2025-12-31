import React from 'react';
import { Icon, IconName } from '../atoms/Icon';
import { Text } from '../atoms/Text';

interface ContactInfoProps {
    icon: IconName;
    label: string;
    value: string;
    href?: string;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({
    icon,
    label,
    value,
    href
}) => {
    const Content = () => (
        <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-[var(--color-background-alt)] transition-colors duration-200">
            <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Icon name={icon} size={24} className="text-white" />
            </div>
            <div>
                <Text variant="small" className="text-[var(--color-muted)] mb-1">
                    {label}
                </Text>
                <Text variant="body" className="font-medium">
                    {value}
                </Text>
            </div>
        </div>
    );

    if (href) {
        return (
            <a href={href} className="block">
                <Content />
            </a>
        );
    }

    return <Content />;
};

export default ContactInfo;
