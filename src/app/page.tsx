'use client';

import { MainLayout } from '@/components/templates/MainLayout';
import { HeroSection } from '@/components/organisms/HeroSection';
import { ServicesGrid } from '@/components/organisms/ServicesGrid';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import Link from 'next/link';

const whyChooseUs = [
  {
    icon: 'hospital' as const,
    title: 'Industry Expertise',
    description: 'Over 15 years of specialized experience in healthcare consulting across hospitals, clinics, and health systems worldwide.'
  },
  {
    icon: 'target' as const,
    title: 'Proven Results',
    description: 'Track record of achieving 98% client satisfaction with measurable improvements in operations and patient outcomes.'
  },
  {
    icon: 'zap' as const,
    title: 'End-to-End Solutions',
    description: 'Comprehensive services from strategic planning through implementation with dedicated ongoing support and optimization.'
  }
];

const trustedBy = [
  'Leading Medical Centers',
  'Government Health Agencies',
  'Private Hospital Networks',
  'Healthcare Investors',
  'Regional Health Systems'
];

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <HeroSection
        title="Transform Your Healthcare Organization"
        subtitle="Welcome to MedCore Healthcare Consulting"
        description="Here is Dr Mohammed Othman Exprerience shining along"
        primaryCta={{ label: 'Request Consultation', href: '/consultation' }}
        secondaryCta={{ label: 'Explore Services', href: '/services' }}
      />

      {/* Trusted By - Social Proof Bar */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <p className="text-xs text-muted font-bold uppercase tracking-widest">
              Trusted by:
            </p>
            {trustedBy.map((item, index) => (
              <p key={index} className="text-sm text-gray-600 font-semibold">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full mb-6">
              <Icon name="award" size={14} className="text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Why MedCore</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">
              Why Healthcare Leaders <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              We bring deep healthcare expertise and a client-first approach to every engagement, delivering measurable impact and sustainable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="group p-8 lg:p-10 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon name={item.icon} size={28} className="text-primary group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{item.title}</h3>
                <p className="text-muted leading-relaxed text-base">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid />

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-primary relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="container text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight">
            Ready to Transform Your Healthcare Organization?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Schedule a free consultation with our experts and discover how we can help you achieve operational excellence and deliver better patient outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/consultation">
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-primary border-white hover:bg-gray-50 min-w-[200px] py-4 text-base font-semibold shadow-lg"
              >
                Get Started Today
                <Icon name="arrow-right" size={20} className="ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10 border border-white/40 min-w-[180px] py-4 text-base font-semibold"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
