'use client';

import React, { useState } from 'react';
import { FormField } from '../molecules/FormField';
import { Button } from '../atoms/Button';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { Icon } from '../atoms/Icon';

interface FormData {
    companyName: string;
    projectType: string;
    location: string;
    timeline: string;
}

interface FormErrors {
    companyName?: string;
    projectType?: string;
    location?: string;
    timeline?: string;
}

const projectTypes = [
    { value: 'hospital-construction', label: 'Hospital Construction' },
    { value: 'facility-renovation', label: 'Facility Renovation' },
    { value: 'equipment-procurement', label: 'Equipment Procurement' },
    { value: 'it-implementation', label: 'Health IT Implementation' },
    { value: 'operational-improvement', label: 'Operational Improvement' },
    { value: 'accreditation', label: 'Accreditation Project' },
    { value: 'other', label: 'Other' }
];

const timelines = [
    { value: 'immediate', label: 'Immediate (within 1 month)' },
    { value: 'short', label: 'Short-term (1-3 months)' },
    { value: 'medium', label: 'Medium-term (3-6 months)' },
    { value: 'long', label: 'Long-term (6+ months)' },
    { value: 'planning', label: 'Just planning' }
];

export const ProjectBriefForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        companyName: '',
        projectType: '',
        location: '',
        timeline: ''
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.companyName.trim()) {
            newErrors.companyName = 'Company name is required';
        }

        if (!formData.projectType) {
            newErrors.projectType = 'Please select a project type';
        }

        if (!formData.location.trim()) {
            newErrors.location = 'Location is required';
        }

        if (!formData.timeline) {
            newErrors.timeline = 'Please select a timeline';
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

        console.log('Project Brief Submitted:', formData);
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
                <Heading level="h3" className="mb-3">Project Brief Received!</Heading>
                <Text variant="muted">
                    Our project management team will review your brief and reach out with next steps.
                </Text>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-1">
            <FormField
                label="Company Name"
                name="companyName"
                type="text"
                placeholder="XYZ Healthcare Group"
                required
                value={formData.companyName}
                onChange={handleChange}
                error={errors.companyName}
            />

            <FormField
                label="Project Type"
                name="projectType"
                type="select"
                placeholder="Select project type"
                required
                options={projectTypes}
                value={formData.projectType}
                onChange={handleChange}
                error={errors.projectType}
            />

            <FormField
                label="Location"
                name="location"
                type="text"
                placeholder="City, Country"
                required
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
            />

            <FormField
                label="Timeline"
                name="timeline"
                type="select"
                placeholder="Select timeline"
                required
                options={timelines}
                value={formData.timeline}
                onChange={handleChange}
                error={errors.timeline}
            />

            {/* File Upload (Disabled - Future Backend) */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-[var(--color-foreground)] mb-2">
                    Attach Documents (Optional)
                </label>
                <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-6 text-center bg-[var(--color-background-alt)]">
                    <Icon name="clipboard" size={32} className="text-[var(--color-muted)] mx-auto mb-2" />
                    <Text variant="small" className="text-[var(--color-muted)]">
                        File upload will be available soon.
                    </Text>
                </div>
            </div>

            <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-6"
                isLoading={isSubmitting}
            >
                Submit Project Brief
            </Button>
        </form>
    );
};

export default ProjectBriefForm;
