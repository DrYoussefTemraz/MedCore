

import { MainLayout } from '@/components/templates/MainLayout';
import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { Icon } from '@/components/atoms/Icon';
import { ConsultationForm } from '@/components/organisms/ConsultationForm';

export const metadata = {
    title: 'Request Consultation - MedCore Healthcare Consulting',
    description: 'Schedule a free consultation with MedCore Healthcare Consulting experts. Let us help transform your healthcare organization.'
};

const benefits = [
    'Free initial strategic assessment',
    'Expert analysis of your challenges',
    'Customized roadmap recommendations',
    'No obligation to proceed'
];

export default function ConsultationPage() {
    return (
        <MainLayout>
            {/* Hero */}
            <section className="pt-36 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-[var(--color-background-alt)] via-white to-white relative overflow-hidden">
                <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-[var(--color-primary)]/[0.04] rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[var(--color-secondary)]/[0.04] rounded-full blur-[120px]" />

                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-secondary)]/[0.08] rounded-full mb-8 animate-fade-in-down">
                            <Icon name="calendar" size={16} className="text-[var(--color-secondary)]" />
                            <span className="text-sm font-semibold text-[var(--color-secondary)]">Complimentary Session</span>
                        </div>
                        <Heading level="h1" className="mb-6 animate-fade-in-up">
                            Request a <span className="gradient-text">Consultation</span>
                        </Heading>
                        <Text variant="lead" className="text-[var(--color-muted)] max-w-2xl mx-auto animate-fade-in-up delay-100">
                            Take the first step toward transforming your healthcare organization. Our experts will analyze your needs and recommend the best solutions.
                        </Text>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-20 lg:py-28 relative z-20">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                        {/* Benefits Sidebar */}
                        <div className="lg:col-span-1 animate-fade-in-up delay-200">
                            <div className="sticky top-32">
                                <div className="bg-[var(--color-primary)]/[0.03] rounded-3xl p-8 border border-[var(--color-primary)]/10 mb-8">
                                    <Heading level="h3" className="mb-6">What You&apos;ll Get</Heading>
                                    <ul className="space-y-4 mb-0">
                                        {benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-start gap-4">
                                                <div className="w-6 h-6 bg-[var(--color-secondary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                                                    <Icon name="check" size={12} className="text-white" strokeWidth={3} />
                                                </div>
                                                <Text variant="body" className="font-medium text-[var(--color-foreground)]">{benefit}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-white rounded-3xl p-8 border border-[var(--color-border-light)] shadow-lg">
                                    <Heading level="h4" className="mb-3">Need Immediate Help?</Heading>
                                    <Text variant="small" className="text-[var(--color-muted)] mb-4">
                                        For urgent inquiries or press contacts, please call our direct line.
                                    </Text>
                                    <a
                                        href="tel:+1234567890"
                                        className="flex items-center gap-3 text-[var(--color-primary)] font-bold text-lg hover:underline decoration-2 underline-offset-4"
                                    >
                                        <Icon name="phone" size={20} />
                                        +1 (234) 567-890
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Consultation Form */}
                        <div className="lg:col-span-2 animate-fade-in-up delay-300">
                            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl shadow-[var(--color-primary)]/5 border border-[var(--color-border-light)]">
                                <Heading level="h3" className="mb-3">Tell Us About Your Goals</Heading>
                                <Text variant="muted" className="mb-10 text-lg">
                                    Fill out the form below to help us understand your needs. We typically respond within 24 hours.
                                </Text>
                                <ConsultationForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className="py-16 lg:py-20 bg-[var(--color-background-alt)] border-t border-[var(--color-border-light)]">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {[
                            { value: '500+', label: 'Consultations', icon: 'users' as const },
                            { value: '98%', label: 'Satisfaction Rate', icon: 'star' as const },
                            { value: '24hrs', label: 'Response Time', icon: 'clock' as const },
                            { value: '15+', label: 'Years Experience', icon: 'award' as const }
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center group">
                                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-xl shadow-sm border border-[var(--color-border-light)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <Icon name={stat.icon} size={20} className="text-[var(--color-primary)]" />
                                </div>
                                <div className="text-3xl font-bold text-[var(--color-foreground)] mb-1">{stat.value}</div>
                                <Text variant="small" className="text-[var(--color-muted)] font-medium uppercase tracking-wide">{stat.label}</Text>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
