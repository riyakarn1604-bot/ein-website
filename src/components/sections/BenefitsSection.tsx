import React from 'react';
import { Zap, Shield, HeadphonesIcon, Globe, ArrowRight } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Fast Processing',
    description: 'Our streamlined process ensures your EIN application is submitted to the IRS as quickly as possible — same-day processing available.',
  },
  {
    icon: Shield,
    title: 'Secure Application',
    description: 'Bank-level SSL encryption, GDPR compliance, and secure document handling ensure your personal and business data is always protected.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Support',
    description: 'Our team of EIN specialists is available 24/7 to guide you through the application process and answer any questions you have.',
  },
  {
    icon: Globe,
    title: 'Global Applicants Welcome',
    description: 'We specialize in helping international applicants. No SSN required — we assist foreign nationals and non-US residents through the full process.',
  },
];

const BenefitsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-navy text-sm font-medium mb-4">
            Why Choose EINPro
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
            Everything you need to get your EIN
          </h2>
          <p className="text-brand-body text-lg max-w-2xl mx-auto">
            We've helped over 10,000 businesses get their EIN. Here's why entrepreneurs trust us.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="card-hover group cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 text-brand-primary`} />
                </div>

                <h3 className="text-lg font-bold text-brand-navy mb-3">{benefit.title}</h3>
                <p className="text-brand-body text-sm leading-relaxed">{benefit.description}</p>

                <div className="mt-5 flex items-center gap-1.5 text-brand-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
