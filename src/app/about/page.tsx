

import { MainLayout } from '@/components/templates/MainLayout';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import Link from 'next/link';
import Image from 'next/image';

const values = [
    {
        icon: 'shield' as const,
        title: 'Integrity',
        description: 'We maintain the highest ethical standards in all our engagements, prioritizing transparency and trust in every partnership.'
    },
    {
        icon: 'star' as const,
        title: 'Excellence',
        description: 'We strive for excellence in every project, continuously raising the bar to deliver world-class healthcare solutions.'
    },
    {
        icon: 'heart' as const,
        title: 'Patient-Centered',
        description: 'Every strategic decision and operational improvement we design puts patient outcomes and experience at the center.'
    },
    {
        icon: 'zap' as const,
        title: 'Innovation',
        description: 'We embrace forward-thinking approaches and cutting-edge technologies to solve complex healthcare challenges.'
    }
];

const team = [
    {
        name: 'Dr. James Wilson',
        role: 'Founder & CEO',
        bio: '25+ years in healthcare leadership and hospital administration, previously serving as CEO of major medical centers.'
    },
    {
        name: 'Sarah Chen',
        role: 'Director of Operations',
        bio: 'Expert in healthcare operations optimization and lean management with a track record of improving efficiency by 40%.'
    },
    {
        name: 'Dr. Michael Brown',
        role: 'Medical Director',
        bio: 'Former Chief Medical Officer with deep expertise in clinical governance, accreditation, and quality improvement.'
    },
    {
        name: 'Emily Roberts',
        role: 'Project Management Lead',
        bio: 'PMP certified with 15+ years managing large-scale healthcare construction and digital transformation projects.'
    }
];

export default function AboutPage() {
    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="relative pt-24 pb-20 md:pt-28 lg:pt-32 lg:pb-24 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero-bg-2.jpg"
                        alt="MedCore Team and Facility"
                        fill
                        className="object-cover"
                        priority
                        quality={90}
                    />
                    <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px] bg-gradient-to-b from-white/95 via-white/80 to-gray-50" />
                </div>

                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full mb-8 animate-fade-in-down">
                            <Icon name="users" size={14} className="text-primary" />
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">Who We Are</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-8 animate-fade-in-up tracking-tight">
                            Transforming Healthcare Through <span className="gradient-text">Excellence</span>
                        </h1>
                        <p className="text-lg lg:text-xl text-muted leading-relaxed animate-fade-in-up delay-100 max-w-3xl mx-auto">
                            We are a team of healthcare professionals and dedicated consultants committed to empowering organizations with strategic insights and operational solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 lg:py-24 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Mission */}
                        <div className="p-8 lg:p-12 rounded-2xl bg-primary/5 border border-primary/10 hover:shadow-md transition-all duration-300">
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                                <Icon name="target" size={28} className="text-primary" />
                            </div>
                            <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">
                                Our Mission
                            </h3>
                            <p className="text-lg text-muted leading-relaxed">
                                To empower healthcare organizations worldwide with strategic insights, operational excellence, and innovative solutions that enhance patient care and drive sustainable growth.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="p-8 lg:p-12 rounded-2xl bg-secondary/5 border border-secondary/10 hover:shadow-md transition-all duration-300">
                            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                                <Icon name="globe" size={28} className="text-secondary" />
                            </div>
                            <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">
                                Our Vision
                            </h3>
                            <p className="text-lg text-muted leading-relaxed">
                                To be the most trusted healthcare consulting partner, recognized for our commitment to excellence, innovation, and measurable impact on healthcare delivery.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
                <div className="container relative z-10">
                    <div className="text-center mb-16 px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/5 border border-secondary/10 rounded-full mb-6">
                            <Icon name="heart" size={14} className="text-secondary" />
                            <span className="text-xs font-bold uppercase tracking-wider text-secondary">Our Principles</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">Our Core Values</h2>
                        <p className="text-lg text-muted max-w-2xl mx-auto">
                            These guiding principles shape our culture, our work, and the results we deliver for our healthcare partners.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Icon name={value.icon} size={24} className="text-primary group-hover:text-white" />
                                </div>
                                <h4 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h4>
                                <p className="text-muted leading-relaxed text-sm">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 lg:py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-16 px-4">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">Leadership Team</h2>
                        <p className="text-lg text-muted max-w-2xl mx-auto">
                            Our experienced leadership brings decades of specialized healthcare expertise to every engagement.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {team.map((member, index) => (
                            <div key={index} className="text-center group">
                                <div className="w-32 h-32 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                    <Icon name="users" size={48} className="text-primary/60" />
                                </div>
                                <h4 className="text-xl font-bold mb-1 text-gray-900">{member.name}</h4>
                                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">
                                    {member.role}
                                </p>
                                <p className="text-muted leading-relaxed text-sm">
                                    {member.bio}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 lg:py-24 bg-primary relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
                <div className="container text-center relative z-10">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight">
                        Ready to Work With Us?
                    </h2>
                    <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Let&apos;s discuss how we can help transform your healthcare organization with our proven methodology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/consultation">
                            <Button variant="outline" size="lg" className="bg-white text-primary border-white hover:bg-gray-50 min-w-[200px] py-4 text-base font-semibold shadow-lg">
                                Get Started Today
                                <Icon name="arrow-right" size={20} className="ml-2" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="ghost" size="lg" className="text-white border border-white/40 hover:bg-white/10 min-w-[160px] py-4 text-base font-semibold">
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
