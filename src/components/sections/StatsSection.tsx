import React from 'react';
import { TrendingUp, Users, Clock, Globe } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '10,000+',
    label: 'Applications Processed',
    description: 'Successfully filed EINs',
    color: 'text-brand-primary',
    bg: 'bg-white',
  },
  {
    icon: Users,
    value: '99%',
    label: 'Success Rate',
    description: 'IRS approval rate',
    color: 'text-brand-primary',
    bg: 'bg-white',
  },
  {
    icon: Clock,
    value: '24/7',
    label: 'Customer Support',
    description: 'Always here for you',
    color: 'text-brand-primary',
    bg: 'bg-white',
  },
  {
    icon: Globe,
    value: '50+',
    label: 'Countries Served',
    description: 'Trusted worldwide',
    color: 'text-brand-primary',
    bg: 'bg-white',
  },
];

const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-brand-primary pattern-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-white/50 text-xs">{stat.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
