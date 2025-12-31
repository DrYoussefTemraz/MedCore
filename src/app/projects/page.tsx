

import { MainLayout } from '@/components/templates/MainLayout';
import { Button } from '@/components/atoms/Button';
import { Icon, IconName } from '@/components/atoms/Icon';
import Link from 'next/link';

const projects = [
    {
        title: 'Regional Medical Center Expansion',
        category: 'Hospital Construction',
        location: 'Texas, USA',
        description: 'Led the project management for a 200-bed hospital expansion, completed on time and 10% under budget.',
        results: ['$45M project completed under budget', '200 new beds added', '18-month timeline achieved', 'Zero safety incidents'],
        icon: 'building' as IconName
    },
    {
        title: 'JCI Accreditation for City Hospital',
        category: 'Healthcare Compliance',
        location: 'Dubai, UAE',
        description: 'Guided the hospital through comprehensive JCI accreditation preparation and successful certification.',
        results: ['Achieved JCI Gold Seal', '95% staff training completion', '40% reduction in patient safety incidents', 'First-time accreditation success'],
        icon: 'award' as IconName
    },
    {
        title: 'Digital Health Transformation',
        category: 'Health IT',
        location: 'Singapore',
        description: 'Implemented an integrated EHR system across 5 clinic locations with telemedicine capabilities.',
        results: ['5 clinics integrated', '60% reduction in paperwork', '85% patient adoption rate', '24/7 telemedicine access'],
        icon: 'zap' as IconName
    },
    {
        title: 'Revenue Cycle Optimization',
        category: 'Financial Management',
        location: 'California, USA',
        description: 'Restructured revenue cycle processes resulting in significant improvements in cash flow and reduction in denials.',
        results: ['35% faster claim processing', '22% reduction in denials', '$2.5M annual savings', 'Improved patient billing satisfaction'],
        icon: 'trending' as IconName
    },
    {
        title: 'Infection Control Program',
        category: 'Quality & Safety',
        location: 'London, UK',
        description: 'Designed and implemented comprehensive infection control protocols for a 500-bed high-traffic hospital.',
        results: ['45% reduction in HAIs', 'Staff compliance at 98%', 'Award-winning program', 'Model for regional hospitals'],
        icon: 'shield' as IconName
    },
    {
        title: 'Staff Optimization Initiative',
        category: 'Workforce Management',
        location: 'Toronto, Canada',
        description: 'Optimized staffing models and scheduling systems for improved efficiency and better work-life balance.',
        results: ['20% reduction in overtime', 'Staff satisfaction up 30%', 'Better patient ratios', 'Reduced turnover rate'],
        icon: 'users' as IconName
    }
];

const stats = [
    { value: '500+', label: 'Projects Completed', icon: 'folder' as const },
    { value: '$2B+', label: 'Value Delivered', icon: 'trending' as const },
    { value: '30+', label: 'Countries Served', icon: 'globe' as const },
    { value: '98%', label: 'Client Satisfaction', icon: 'star' as const }
];

export default function ProjectsPage() {
    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="pt-36 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-[var(--color-background-alt)] via-white to-white relative overflow-hidden">
                <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-[var(--color-primary)]/[0.04] rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[var(--color-secondary)]/[0.04] rounded-full blur-[120px]" />

                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-secondary)]/[0.08] rounded-full mb-8 animate-fade-in-down">
                            <Icon name="briefcase" size={16} className="text-[var(--color-secondary)]" />
                            <span className="text-sm font-semibold text-[var(--color-secondary)]">Case Studies</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-8 animate-fade-in-up">
                            Our Successful <span className="gradient-text">Engagements</span>
                        </h1>
                        <p className="text-lg lg:text-xl xl:text-2xl text-[var(--color-muted)] mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-100">
                            Explore our track record of transforming healthcare organizations and delivering measurable results across the globe.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Overview */}
            <section className="py-16 lg:py-20 lg:-mt-24 relative z-20">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-3xl shadow-xl shadow-[var(--color-primary)]/5 border border-[var(--color-border-light)] text-center animate-fade-in-up"
                                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                            >
                                <div className="w-12 h-12 mx-auto mb-4 bg-[var(--color-primary)]/[0.06] rounded-xl flex items-center justify-center">
                                    <Icon name={stat.icon} size={24} className="text-[var(--color-primary)]" />
                                </div>
                                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                                <p className="text-sm font-medium text-[var(--color-muted)]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-24 lg:py-32">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-3xl border border-[var(--color-border-light)] overflow-hidden transition-all duration-400 hover:shadow-2xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-2 flex flex-col h-full"
                            >
                                {/* Header */}
                                <div className="p-8 pb-6 border-b border-[var(--color-border-light)] bg-gradient-to-br from-[var(--color-background-alt)] to-white">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-[var(--color-border-light)] flex items-center justify-center">
                                            <Icon name={project.icon} size={28} className="text-[var(--color-primary)]" strokeWidth={1.5} />
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary)]/[0.08] px-3 py-1.5 rounded-full mb-2">
                                                {project.category}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)]">
                                                <Icon name="location" size={12} />
                                                {project.location}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                                        {project.title}
                                    </h3>
                                </div>

                                {/* Body */}
                                <div className="p-8 pt-6 flex-1 flex flex-col">
                                    <p className="text-[var(--color-muted)] mb-8 leading-relaxed text-[0.95rem]">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto">
                                        <h4 className="text-sm font-bold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
                                            <Icon name="award" size={16} className="text-[var(--color-secondary)]" />
                                            Key Results
                                        </h4>
                                        <ul className="space-y-3 mb-6">
                                            {project.results.map((result, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                                                    <div className="w-5 h-5 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                        <Icon name="check" size={12} className="text-[var(--color-secondary)]" strokeWidth={3} />
                                                    </div>
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 lg:py-32 gradient-bg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
                <div className="container text-center relative z-10">
                    <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
                        Want Similar Results for Your Organization?
                    </h2>
                    <p className="text-lg lg:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Let&apos;s discuss your unique challenges and how our proven methodologies can help you achieve your goals.
                    </p>
                    <Link href="/consultation">
                        <Button variant="outline" size="lg" className="bg-white text-[var(--color-primary)] border-white hover:bg-white/95 min-w-[220px] py-5 text-lg font-semibold">
                            Start Your Project
                        </Button>
                    </Link>
                </div>
            </section>
        </MainLayout>
    );
}
