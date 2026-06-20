import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Lock, Globe, HeadphonesIcon, ArrowRight, Star, Zap } from 'lucide-react';

const trustItems = [
  { icon: Lock, label: 'SSL Secured' },
  { icon: Shield, label: 'IRS Compliant Process' },
  { icon: HeadphonesIcon, label: '24/7 Support' },
  { icon: Globe, label: 'Global Applicants' },
];

// SVG EIN Certificate Illustration
const EINIllustration: React.FC = () => (
  <div className="relative w-full max-w-md mx-auto animate-float">
    {/* Glow background */}
    <div className="absolute inset-0 hero-glow rounded-full" />

    {/* Main Certificate Card */}
    <div className="relative bg-cream rounded-3xl p-6 shadow-premium border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium">OFFICIAL DOCUMENT</p>
            <p className="text-sm font-bold text-brand-navy">EIN Certificate</p>
          </div>
        </div>
        <div className="badge bg-green-100 text-green-700">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Verified
        </div>
      </div>

      {/* EIN Number Display */}
      <div className="bg-brand-primary/10 rounded-2xl p-4 mb-4 border border-brand-primary/20">
        <p className="text-xs text-gray-400 mb-1">Employer Identification Number</p>
        <p className="text-2xl font-bold text-brand-navy tracking-widest font-mono">XX-XXXXXXX</p>
        <p className="text-xs text-gray-400 mt-1">Assigned by the IRS</p>
      </div>

      {/* Business Info */}
      <div className="space-y-2 mb-5">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Business Name</span>
          <span className="font-semibold text-brand-navy">Your Business LLC</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Entity Type</span>
          <span className="font-semibold text-brand-navy">Limited Liability Company</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Issue Date</span>
          <span className="font-semibold text-brand-navy">Instant Delivery</span>
        </div>
      </div>

      {/* Checkmarks */}
      <div className="grid grid-cols-2 gap-2">
        {['IRS Compliant', 'Officially Issued', 'Digital Delivery', 'Lifetime Valid'].map((item) => (
          <div key={item} className="flex items-center gap-1.5 text-xs text-gray-600">
            <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>

      {/* Seal */}
      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-brand-accent shadow-accent-glow flex items-center justify-center border-4 border-white">
        <div className="text-center">
          <Star className="w-4 h-4 text-white mx-auto" />
          <p className="text-white text-xs font-bold leading-tight">SEAL</p>
        </div>
      </div>
    </div>

    {/* Floating badges */}
    <div className="absolute -left-6 top-1/4 bg-white rounded-2xl p-3 shadow-card border border-border animate-pulse-soft">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="w-3.5 h-3.5 text-green-600" />
        </div>
        <div>
          <p className="text-xs font-semibold text-brand-navy">Approved!</p>
          <p className="text-xs text-gray-400">2 hrs ago</p>
        </div>
      </div>
    </div>

    <div className="absolute -right-6 bottom-1/4 bg-white rounded-2xl p-3 shadow-card border border-border animate-pulse-soft" style={{ animationDelay: '1s' }}>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-brand-primary" />
        </div>
        <div>
          <p className="text-xs font-semibold text-brand-navy">Fast Process</p>
          <p className="text-xs text-gray-400">Same day</p>
        </div>
      </div>
    </div>
  </div>
);

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden pattern-dots">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-navy text-sm font-medium mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-soft" />
              IRS Compliant Process · 10,000+ Applications Filed
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-navy leading-tight mb-6">
              Get Your U.S. EIN{' '}
              <span className="relative">
                <span className="text-brand-accent">Quickly</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M0 4 Q50 0 100 4 Q150 8 200 4" stroke="#CE2626" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>{' '}
              & Securely
            </h1>

            <p className="text-lg text-brand-body leading-relaxed mb-8 max-w-lg">
              Apply for your Employer Identification Number through a simple, secure, and professional process. Trusted by entrepreneurs worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/apply" className="btn-primary text-base px-8 py-4">
                Apply Now <ArrowRight className="w-5 h-5" />
              </Link>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary text-base px-8 py-4"
              >
                Check Eligibility
              </button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {trustItems.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-border shadow-soft hover:border-brand-primary transition-all duration-300 cursor-default group"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-all">
                    <Icon className="w-4 h-4 text-brand-primary" />
                  </div>
                  <span className="text-brand-navy/80 text-xs font-medium text-center leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:block">
            <EINIllustration />
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="#FFFFFF" fillOpacity="1" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
