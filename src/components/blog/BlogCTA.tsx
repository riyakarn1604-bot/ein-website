import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const BlogCTA: React.FC = () => {
  return (
    <div className="blog-cta-inline my-10 p-6 sm:p-8 bg-gradient-to-r from-brand-bg to-white dark:from-gray-800 dark:to-gray-900 border-2 border-brand-primary/20 dark:border-brand-primary/30 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left transition-transform hover:-translate-y-1 duration-300">
      <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
        <ShieldCheck className="w-8 h-8 text-brand-primary" />
      </div>
      <div className="flex-1">
        <h4 className="text-xl font-bold text-brand-navy dark:text-white mb-2 m-0">Ready to get your EIN?</h4>
        <p className="text-brand-body dark:text-gray-300 text-sm m-0">
          Our experts process EIN applications daily. Fast, secure, and IRS compliant for US and international founders.
        </p>
      </div>
      <div className="flex-shrink-0 w-full sm:w-auto">
        <Link to="/apply" className="inline-flex w-full sm:w-auto justify-center items-center px-6 py-3 rounded-xl bg-brand-navy text-white font-bold hover:bg-brand-navy/90 dark:bg-brand-primary dark:hover:bg-brand-primary/90 transition-all shadow-md hover:shadow-lg">
          Start Application →
        </Link>
      </div>
    </div>
  );
};
