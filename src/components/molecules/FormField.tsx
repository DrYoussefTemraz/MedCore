import React from 'react';
import { Label } from '../atoms/Label';
import { Input } from '../atoms/Input';
import { Textarea } from '../atoms/Textarea';
import { Select } from '../atoms/Select';

interface FormFieldProps {
    label: string;
    name: string;
    type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
    placeholder?: string;
    required?: boolean;
    error?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    options?: { value: string; label: string }[];
    icon?: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
    label,
    name,
    type = 'text',
    placeholder,
    required = false,
    error,
    value,
    onChange,
    options = [],
    icon
}) => {
    return (
        <div className="mb-4">
            <Label htmlFor={name} required={required}>
                {label}
            </Label>

            {type === 'textarea' ? (
                <Textarea
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    error={error}
                    value={value}
                    onChange={onChange}
                />
            ) : type === 'select' ? (
                <Select
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    options={options}
                    error={error}
                    value={value}
                    onChange={onChange}
                />
            ) : (
                <Input
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    error={error}
                    value={value}
                    onChange={onChange}
                    icon={icon}
                />
            )}
        </div>
    );
};

export default FormField;
