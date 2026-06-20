import React from 'react';
import { FileText, Upload, Cog, CheckCircle2, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Fill Application',
    description: 'Complete our simple multi-step form with your business and personal information. Takes only 5-10 minutes.',
    color: 'bg-brand-primary',
    textColor: 'text-white',
  },
  {
    number: '02',
    icon: Upload,
    title: 'Upload Documents',
    description: 'Securely upload your identification documents and business registration papers via our encrypted portal.',
    color: 'bg-brand-primary/80',
    textColor: 'text-white',
  },
  {
    number: '03',
    icon: Cog,
    title: 'We Process',
    description: 'Our expert team reviews your application and submits it directly to the IRS on your behalf.',
    color: 'bg-brand-accent/80',
    textColor: 'text-white',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Receive Your EIN',
    description: 'Your EIN is delivered digitally to your email. Use it immediately to open bank accounts and file taxes.',
    color: 'bg-brand-accent',
    textColor: 'text-white',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-sm font-medium mb-4">
            Simple Process
          </div>
          <h2 className="section-title mb-4">How It Works</h2>
          <p className="section-subtitle mx-auto">
            Get your EIN in 4 simple steps. Our streamlined process makes it easy for anyone to apply.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector Line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-primary via-brand-primary to-brand-accent mx-32 z-0 opacity-30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex flex-col items-center text-center group">
                  {/* Step Circle */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center shadow-card group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${step.textColor}`} />
                    </div>
                    <div className={`absolute -top-2 -right-2 w-7 h-7 rounded-full ${step.color} flex items-center justify-center text-xs font-bold ${step.textColor} border-2 border-white shadow-sm`}>
                      {step.number.slice(1)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-white rounded-2xl p-5 shadow-soft border border-border w-full group-hover:shadow-card group-hover:-translate-y-1 transition-all duration-300">
                    <h3 className="text-lg font-bold text-brand-navy mb-2">{step.title}</h3>
                    <p className="text-brand-body text-sm leading-relaxed">{step.description}</p>
                  </div>

                  {/* Arrow (except last) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute right-0 top-14 items-center">
                      <ArrowRight className="w-5 h-5 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a href="/apply" className="btn-outline inline-flex">
            Start Your Application <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
