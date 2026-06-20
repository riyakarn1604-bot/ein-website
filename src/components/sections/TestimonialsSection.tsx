import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';

const avatarColors = [
  'bg-brand-primary text-white',
  'bg-brand-accent text-white',
  'bg-brand-navy text-white',
  'bg-brand-primary/80 text-white',
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-4">
            Customer Reviews
          </div>
          <h2 className="section-title mb-4">Trusted by Entrepreneurs Worldwide</h2>
          <p className="section-subtitle mx-auto">
            Don't just take our word for it. Here's what our customers say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-hover flex flex-col"
            >
              {/* Quote icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-brand-primary/30" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />
                ))}
              </div>

              {/* Review */}
              <p className="text-brand-body text-sm leading-relaxed flex-1 mb-6">
                "{testimonial.review}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${avatarColors[index % avatarColors.length]}`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-brand-navy text-sm">{testimonial.name}</p>
                  <p className="text-gray-400 text-xs">{testimonial.businessType} · {testimonial.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <div className="mt-14 bg-brand-bg rounded-3xl p-6 border border-border shadow-soft text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex -space-x-3">
              {avatarColors.map((color, i) => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-brand-bg flex items-center justify-center text-sm font-bold ${color}`}>
                  {['AC', 'MJ', 'IS', 'AA'][i]}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-brand-primary fill-brand-primary" />)}
                <span className="font-bold text-brand-navy ml-1">4.9/5</span>
              </div>
              <p className="text-brand-body text-sm">From 2,400+ verified reviews on Trustpilot</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
