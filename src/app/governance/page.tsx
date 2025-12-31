

import { MainLayout } from '@/components/templates/MainLayout';
import { Button } from '@/components/atoms/Button';
import { Icon, IconName } from '@/components/atoms/Icon';
import { services } from '@/data/services';
import Link from 'next/link';

const governanceService = services.find(s => s.id === 'governance');

const accreditations = [
    { name: 'JCI', fullName: 'Joint Commission International', icon: 'globe' as const },
    { name: 'NABH', fullName: 'National Accreditation Board for Hospitals', icon: 'users' as const },
    { name: 'ISO 9001', fullName: 'Quality Management Systems', icon: 'award' as const },
    { name: 'ISO 14001', fullName: 'Environmental Management', icon: 'trending' as const },
    { name: 'ISO 45001', fullName: 'Occupational Health & Safety', icon: 'shield' as const }
];

export default function GovernancePage() {
    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="pt-36 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-[var(--color-background-alt)] via-white to-white relative overflow-hidden">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-[var(--color-primary)]/[0.04] rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] bg-[var(--color-secondary)]/[0.04] rounded-full blur-[100px]" />

                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="w-24 h-24 lg:w-28 lg:h-28 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-[var(--color-primary)]/20 animate-scale-in">
                            <Icon name="shield" size={48} className="text-white" strokeWidth={1.5} />
                        </div>
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 animate-fade-in-up">
                            Governance & <span className="gradient-text">Compliance</span>
                        </h1>
                        <p className="text-lg lg:text-xl xl:text-2xl text-[var(--color-muted)] mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-100">
                            Navigate complex healthcare regulations and achieve prestigious accreditations with our expert governance consulting services.
                        </p>
                    </div>
                </div>
            </section>

            {/* Accreditations Section */}
            <section className="py-20 lg:py-28 bg-[var(--color-background-alt)]">
                <div className="container">
                    <div className="text-center mb-16 lg:mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-secondary)]/[0.08] rounded-full mb-6">
                            <Icon name="award" size={16} className="text-[var(--color-secondary)]" />
                            <span className="text-sm font-semibold text-[var(--color-secondary)]">Recognized Standards</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Accreditations We Support</h2>
                        <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
                            Our experts guide you through the rigorous process of achieving and maintaining these prestigious certifications.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                        {accreditations.map((acc, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-3xl border border-[var(--color-border-light)] text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 mx-auto mb-6 bg-[var(--color-primary)]/[0.05] rounded-2xl flex items-center justify-center group-hover:bg-[var(--color-primary)]/[0.1] transition-colors">
                                    <Icon name={acc.icon} size={32} className="text-[var(--color-primary)]" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{acc.name}</h3>
                                <p className="text-sm text-[var(--color-muted)] line-clamp-2">{acc.fullName}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            {governanceService && (
                <section className="py-24 lg:py-32">
                    <div className="container">
                        <div className="text-center mb-16 lg:mb-24">
                            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6">Our Governance Services</h2>
                            <p className="text-lg lg:text-xl text-[var(--color-muted)] max-w-3xl mx-auto">
                                Comprehensive governance solutions designed to protect your organization, ensure regulatory compliance, and optimize performance.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                            {governanceService.subcategories.map((sub, index) => (
                                <div
                                    key={sub.id}
                                    className="group bg-white p-8 lg:p-10 rounded-3xl border border-[var(--color-border-light)] hover:shadow-2xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
                                >
                                    <div className="flex items-start gap-5 mb-6">
                                        <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            <Icon name="shield" size={28} className="text-white" strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                                                {sub.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-[var(--color-muted)] mb-8 leading-relaxed flex-1">
                                        {sub.description}
                                    </p>

                                    <div className="pt-6 border-t border-[var(--color-border-light)]">
                                        <ul className="space-y-3">
                                            {sub.benefits.slice(0, 3).map((benefit, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                                                    <div className="w-5 h-5 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                        <Icon name="check" size={12} className="text-[var(--color-secondary)]" strokeWidth={3} />
                                                    </div>
                                                    <span>{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Why Governance Matters */}
            <section className="py-24 lg:py-32 bg-[var(--color-foreground)] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-primary)]/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-8 border border-white/10">
                                <Icon name="activity" size={16} className="text-[var(--color-secondary)]" />
                                <span className="text-sm font-semibold text-[var(--color-secondary)]">Strategic Impact</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-8">
                                Why Governance Matters
                            </h2>
                            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                                Strong governance protects your organization from regulatory penalties, improves patient safety, and builds stakeholder trust. In today&apos;s complex healthcare environment, robust governance frameworks are essential for sustainable success.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Avoid costly regulatory penalties',
                                    'Build patient and stakeholder trust',
                                    'Improve operational efficiency',
                                    'Reduce organizational risk'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center flex-shrink-0">
                                            <Icon name="check" size={16} className="text-[var(--color-secondary)]" strokeWidth={3} />
                                        </div>
                                        <span className="font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { value: '100%', label: 'Accreditation Success Rate', icon: 'award' as const },
                                { value: '50+', label: 'Audits Conducted', icon: 'clipboard' as const },
                                { value: '0', label: 'Client Penalties', icon: 'shield' as const },
                                { value: '24/7', label: 'Compliance Support', icon: 'clock' as const }
                            ].map((stat, idx) => (
                                <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 text-center group hover:bg-white/10 transition-all duration-300">
                                    <div className="w-12 h-12 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Icon name={stat.icon} size={24} className="text-[var(--color-secondary)]" />
                                    </div>
                                    <div className="text-3xl lg:text-4xl font-bold text-white mb-2">{stat.value}</div>
                                    <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 lg:py-32 gradient-bg relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
                <div className="container text-center relative z-10">
                    <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
                        Ready to Strengthen Your Governance?
                    </h2>
                    <p className="text-lg lg:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Let our experts help you navigate regulatory requirements and achieve accreditation with confidence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/consultation">
                            <Button variant="outline" size="lg" className="bg-white text-[var(--color-primary)] border-white hover:bg-white/95 min-w-[200px] py-5 text-lg font-semibold">
                                Get Started
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="ghost" size="lg" className="text-white border-2 border-white/40 hover:bg-white/10 min-w-[160px] py-5 text-lg font-semibold">
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
