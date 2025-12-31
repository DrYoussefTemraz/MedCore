

import { MainLayout } from '@/components/templates/MainLayout';
import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { Icon } from '@/components/atoms/Icon';
import { ContactForm } from '@/components/organisms/ContactForm';
import { ContactInfo } from '@/components/molecules/ContactInfo';

export const metadata = {
    title: 'Contact Us - MedCore Healthcare Consulting',
    description: 'Get in touch with MedCore Healthcare Consulting. Contact us for inquiries about our healthcare consulting services.'
};

export default function ContactPage() {
    return (
        <MainLayout>
            {/* Hero */}
            <section className="pt-32 pb-20 lg:pt-40 lg:pb-24 bg-gray-50 border-b border-gray-100">
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/5 border border-secondary/10 rounded-full mb-8 animate-fade-in-down">
                            <Icon name="email" size={14} className="text-secondary" />
                            <span className="text-xs font-bold uppercase tracking-wider text-secondary">Get in Touch</span>
                        </div>
                        <Heading level="h1" className="text-4xl lg:text-5xl font-bold mb-6 animate-fade-in-up tracking-tight">
                            Contact <span className="gradient-text">Us</span>
                        </Heading>
                        <Text variant="lead" className="text-muted text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-100">
                            Have questions about our services or need expert advice? We&apos;re here to help. Reach out and our team will respond within 24 hours.
                        </Text>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 lg:py-24 bg-white relative z-20">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Contact Form */}
                        <div className="bg-white rounded-xl p-8 lg:p-10 shadow-sm border border-gray-100 animate-fade-in-up delay-200">
                            <Heading level="h3" className="text-2xl font-bold mb-2 text-gray-900">Send Us a Message</Heading>
                            <Text variant="muted" className="mb-8 text-sm">
                                Fill out the form below and we&apos;ll get back to you shortly.
                            </Text>
                            <ContactForm />
                        </div>

                        {/* Contact Information */}
                        <div className="animate-fade-in-up delay-300">
                            <div className="mb-12">
                                <Heading level="h3" className="text-2xl font-bold mb-6 text-gray-900">Contact Information</Heading>
                                <Text variant="muted" className="mb-8 text-lg">
                                    Choose the most convenient way to reach us. Our team is available Monday through Friday, 9 AM to 6 PM.
                                </Text>

                                <div className="space-y-6 mb-10">
                                    <ContactInfo
                                        icon="location"
                                        label="Visit Our Office"
                                        value="123 Healthcare Boulevard, Medical City, MC 12345"
                                    />
                                    <ContactInfo
                                        icon="phone"
                                        label="Call Us"
                                        value="+1 (234) 567-890"
                                        href="tel:+1234567890"
                                    />
                                    <ContactInfo
                                        icon="email"
                                        label="Email Us"
                                        value="info@medcore.com"
                                        href="mailto:info@medcore.com"
                                    />
                                    <ContactInfo
                                        icon="clock"
                                        label="Business Hours"
                                        value="Monday - Friday: 9 AM - 6 PM"
                                    />
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="rounded-xl overflow-hidden h-72 bg-gray-50 flex items-center justify-center border border-gray-100 relative group cursor-pointer hover:shadow-md transition-all duration-300">
                                <div className="absolute inset-0 bg-white/50 group-hover:bg-transparent transition-colors duration-300" />
                                <div className="text-center relative z-10">
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                        <Icon name="location" size={24} className="text-primary" />
                                    </div>
                                    <Text variant="muted" className="font-semibold text-sm">View on Google Maps</Text>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Preview */}
            <section className="py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <Heading level="h2" className="text-3xl lg:text-4xl font-bold mb-4 tracking-tight">Frequently Asked Questions</Heading>
                        <p className="text-muted max-w-2xl mx-auto">
                            Common questions about our consulting services and engagement process.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-6">
                        {[
                            {
                                q: 'What types of healthcare organizations do you work with?',
                                a: 'We work with hospitals, clinics, health systems, ambulatory care centers, government health bodies, and healthcare investors.'
                            },
                            {
                                q: 'How long does a typical consulting engagement last?',
                                a: 'Engagements vary from short-term assessments (2-4 weeks) to long-term transformation projects (12+ months), depending on scope and objectives.'
                            },
                            {
                                q: 'Do you offer international consulting services?',
                                a: 'Yes, we have a global reach and have successfully completed projects in over 30 countries across North America, Europe, Middle East, and Asia.'
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <Heading level="h4" className="text-lg font-bold mb-3 text-gray-900">{faq.q}</Heading>
                                <Text variant="muted" className="leading-relaxed text-sm">{faq.a}</Text>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
