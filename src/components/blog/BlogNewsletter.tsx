import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export const BlogNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Mock subscription
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 5000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-brand-navy to-[#15202b] relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-10 mix-blend-overlay"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <Mail className="w-12 h-12 text-brand-primary mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Get EIN & IRS Updates
        </h2>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Join thousands of founders who receive our latest tax compliance guides, IRS updates, and business resources directly in their inbox.
        </p>

        {subscribed ? (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl flex items-center justify-center gap-3 animate-fade-in max-w-md mx-auto">
            <CheckCircle2 className="w-6 h-6" />
            <span className="font-medium text-lg">Thanks for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email..."
              required
              className="flex-1 px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all backdrop-blur-sm"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-2xl bg-brand-primary text-white font-bold hover:bg-brand-primary/90 transition-all shadow-glow hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="text-xs text-gray-400 mt-4">
          We care about your data in our <a href="#" className="underline hover:text-white">privacy policy</a>.
        </p>
      </div>
    </section>
  );
};
