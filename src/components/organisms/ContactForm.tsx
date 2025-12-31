'use client';

import React, { useState } from 'react';
import { FormField } from '../molecules/FormField';
import { Button } from '../atoms/Button';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

interface FormData {
    fullName: string;
    organizationName: string;
    email: string;
    phone: string;
    message: string;
}

interface FormErrors {
    fullName?: string;
    organizationName?: string;
    email?: string;
    phone?: string;
    message?: string;
}

export const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        organizationName: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.organizationName.trim()) {
            newErrors.organizationName = 'Organization name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsSubmitting(true);

        // Simulate API call
        console.log('Contact Form Submitted:', formData);
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="text-center py-12">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <Heading level="h3" className="mb-3">Thank You!</Heading>
                <Text variant="muted">
                    We&apos;ve received your message and will get back to you within 24 hours.
                </Text>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <FormField
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    error={errors.fullName}
                />
                <FormField
                    label="Organization Name"
                    name="organizationName"
                    type="text"
                    placeholder="ABC Hospital"
                    required
                    value={formData.organizationName}
                    onChange={handleChange}
                    error={errors.organizationName}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                <FormField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+1 (234) 567-890"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                />
            </div>

            <FormField
                label="Message"
                name="message"
                type="textarea"
                placeholder="Tell us about your inquiry..."
                required
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
            />

            <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-6"
                isLoading={isSubmitting}
            >
                Send Message
            </Button>
        </form>
    );
};

export default ContactForm;
