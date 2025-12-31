'use client';

import React, { useState } from 'react';
import { FormField } from '../molecules/FormField';
import { Button } from '../atoms/Button';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { services, organizationTypes, budgetRanges, contactMethods } from '@/data/services';

interface FormData {
    name: string;
    organizationType: string;
    serviceInterested: string;
    projectDescription: string;
    budgetRange: string;
    contactMethod: string;
    email: string;
    phone: string;
}

interface FormErrors {
    name?: string;
    organizationType?: string;
    serviceInterested?: string;
    projectDescription?: string;
    email?: string;
    phone?: string;
}

export const ConsultationForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        organizationType: '',
        serviceInterested: '',
        projectDescription: '',
        budgetRange: '',
        contactMethod: 'email',
        email: '',
        phone: ''
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Flatten services for dropdown
    const serviceOptions = services.flatMap((category) => [
        { value: category.id, label: `📁 ${category.title}` },
        ...category.subcategories.map((sub) => ({
            value: sub.id,
            label: `   → ${sub.title}`
        }))
    ]);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.organizationType) {
            newErrors.organizationType = 'Please select organization type';
        }

        if (!formData.serviceInterested) {
            newErrors.serviceInterested = 'Please select a service';
        }

        if (!formData.projectDescription.trim()) {
            newErrors.projectDescription = 'Project description is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (formData.contactMethod === 'phone' && !formData.phone.trim()) {
            newErrors.phone = 'Phone number is required for phone contact';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsSubmitting(true);

        console.log('Consultation Form Submitted:', formData);
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <Heading level="h2" className="mb-4">Consultation Request Received!</Heading>
                <Text variant="lead" className="text-[var(--color-muted)] max-w-md mx-auto">
                    Our team will review your request and contact you within 24-48 hours to schedule your consultation.
                </Text>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <FormField
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="Dr. John Smith"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                />
                <FormField
                    label="Organization Type"
                    name="organizationType"
                    type="select"
                    placeholder="Select organization type"
                    required
                    options={organizationTypes}
                    value={formData.organizationType}
                    onChange={handleChange}
                    error={errors.organizationType}
                />
            </div>

            <FormField
                label="Service Interested In"
                name="serviceInterested"
                type="select"
                placeholder="Select a service"
                required
                options={serviceOptions}
                value={formData.serviceInterested}
                onChange={handleChange}
                error={errors.serviceInterested}
            />

            <FormField
                label="Project Description"
                name="projectDescription"
                type="textarea"
                placeholder="Please describe your project, goals, and any specific requirements..."
                required
                value={formData.projectDescription}
                onChange={handleChange}
                error={errors.projectDescription}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <FormField
                    label="Budget Range (Optional)"
                    name="budgetRange"
                    type="select"
                    placeholder="Select budget range"
                    options={budgetRanges}
                    value={formData.budgetRange}
                    onChange={handleChange}
                />
                <FormField
                    label="Preferred Contact Method"
                    name="contactMethod"
                    type="select"
                    placeholder="Select contact method"
                    options={contactMethods}
                    value={formData.contactMethod}
                    onChange={handleChange}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@hospital.com"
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
                    required={formData.contactMethod === 'phone'}
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                />
            </div>

            <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-6"
                isLoading={isSubmitting}
            >
                Request Consultation
            </Button>

            <Text variant="small" className="text-center text-[var(--color-muted)] mt-4">
                By submitting this form, you agree to our privacy policy and terms of service.
            </Text>
        </form>
    );
};

export default ConsultationForm;
