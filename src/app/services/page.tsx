import { MainLayout } from '@/components/templates/MainLayout';
import { ServicesGrid } from '@/components/organisms/ServicesGrid';
import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import Link from 'next/link';

export const metadata = {
    title: 'Our Services - MedCore Healthcare Consulting',
    description: 'Explore our comprehensive healthcare consulting services including healthcare management, facility management, medical management, governance, and project management.'
};

export default function ServicesPage() {
    return (
        <MainLayout>
            {/* Hero */}
            <section className="pt-32 pb-20 lg:pt-40 lg:pb-24 bg-gray-50 border-b border-gray-100">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <Heading level="h1" className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                            Our <span className="gradient-text">Services</span>
                        </Heading>
                        <Text variant="lead" className="text-muted text-lg lg:text-xl leading-relaxed">
                            Comprehensive healthcare consulting services designed to transform your organization and deliver measurable results.
                        </Text>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <ServicesGrid
                title="Explore Our Expertise"
                description="Select a service category to learn more about how we can help your organization."
            />

            {/* Process Section */}
            <section className="py-20 lg:py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <Heading level="h2" className="text-3xl lg:text-4xl font-bold mb-4 tracking-tight">Our Approach</Heading>
                        <Text variant="muted" className="max-w-2xl mx-auto text-lg">
                            We follow a proven methodology to deliver consistent results and sustainable value to our healthcare partners.
                        </Text>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { step: '01', title: 'Discovery', desc: 'We assess your current state and understand your specific challenges and goals.' },
                            { step: '02', title: 'Strategy', desc: 'We develop a customized roadmap and strategic plan for your organization.' },
                            { step: '03', title: 'Implementation', desc: 'We work alongside your team to execute the plan and drive change.' },
                            { step: '04', title: 'Optimization', desc: 'We continuously monitor and improve outcomes for long-term success.' }
                        ].map((item, index) => (
                            <div key={index} className="relative p-8 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white transition-colors duration-300">
                                <div className="text-5xl font-black text-primary/10 mb-6 font-sans">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 lg:py-24 bg-primary relative overflow-hidden">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="container text-center relative z-10">
                    <Heading level="h3" className="text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight">
                        Not Sure Which Service You Need?
                    </Heading>
                    <Text variant="body" className="text-white/90 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
                        Schedule a free consultation and our experts will help identify the right solutions for your organization.
                    </Text>
                    <Link href="/consultation">
                        <Button variant="outline" size="lg" className="bg-white text-primary border-white hover:bg-gray-50 min-w-[200px] py-4 text-base font-semibold shadow-lg">
                            Get Expert Guidance
                            <Icon name="arrow-right" size={20} className="ml-2" />
                        </Button>
                    </Link>
                </div>
            </section>
        </MainLayout>
    );
}
