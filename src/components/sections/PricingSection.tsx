import React from 'react';
import { Check, Zap, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_PLANS } from '../../data/mockData';
import clsx from 'clsx';

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-brand-bg pattern-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-4">
            Simple Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
            Choose the Right Plan for You
          </h2>
          <p className="text-brand-body text-lg max-w-2xl mx-auto">
            Transparent pricing. No hidden fees. Pay once, get your EIN delivered.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={clsx(
                'relative flex flex-col',
                plan.popular
                  ? 'pricing-card-popular scale-105 z-10'
                  : 'pricing-card'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-accent text-white text-xs font-bold shadow-accent-glow">
                    <Star className="w-3 h-3 fill-white" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  {plan.popular && (
                    <div className="w-6 h-6 rounded-lg bg-brand-accent/10 flex items-center justify-center">
                      <Zap className="w-3.5 h-3.5 text-brand-accent" />
                    </div>
                  )}
                  <h3 className="font-bold text-brand-navy text-lg">{plan.name}</h3>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-bold text-brand-navy">${plan.price}</span>
                  <span className="text-gray-400 text-sm mb-1.5">/one-time</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                  <Zap className="w-3 h-3" />
                  {plan.processing}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-6" />

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.popular ? 'bg-brand-accent/10' : 'bg-green-100'}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-brand-accent' : 'text-green-600'}`} />
                    </div>
                    <span className="text-brand-body text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                to="/apply"
                className={clsx(
                  'w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95',
                  plan.popular
                    ? 'bg-brand-accent text-white hover:bg-brand-accent/90 shadow-accent-glow'
                    : 'bg-brand-navy text-white hover:bg-brand-navy/90'
                )}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Guarantee Note */}
        <div className="text-center mt-12">
          <p className="text-brand-body text-sm">
            🔒 100% Secure Payment · Money-back guarantee if we can't get your EIN · No subscription required
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
