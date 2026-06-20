import React from 'react';
import { BookOpen, FileText, Building2, Globe, Calculator, ShieldCheck, Heart, Briefcase } from 'lucide-react';

interface CategoryGridProps {
  onSelectCategory: (category: string) => void;
  selectedCategory: string | null;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory, selectedCategory }) => {
  const categories = [
    { name: 'EIN Basics', icon: BookOpen, description: 'Fundamentals of tax IDs' },
    { name: 'EIN Application', icon: FileText, description: 'Step-by-step applying guides' },
    { name: 'EIN For LLC', icon: Building2, description: 'Specifics for LLC owners' },
    { name: 'EIN For Non-US Residents', icon: Globe, description: 'International applicant guides' },
    { name: 'Business Taxes', icon: Calculator, description: 'Tax filing and requirements' },
    { name: 'IRS Compliance', icon: ShieldCheck, description: 'Staying legal and compliant' },
    { name: 'Nonprofits', icon: Heart, description: 'Tax IDs for charities' },
    { name: 'Corporations', icon: Briefcase, description: 'S-Corp & C-Corp guidelines' },
  ];

  return (
    <section className="py-16 bg-brand-bg dark:bg-gray-900/50 border-t border-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy dark:text-white mb-3">Browse by Topic</h2>
          <p className="text-brand-body dark:text-gray-400">Find exactly what you need in our categorized resource library.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;
            
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-start text-left gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                  isSelected 
                    ? 'bg-brand-navy border-brand-navy shadow-lg scale-105' 
                    : 'bg-white dark:bg-gray-800 border-border dark:border-gray-700 hover:border-brand-primary hover:shadow-md hover:-translate-y-1'
                }`}
              >
                <div className={`p-3 rounded-xl flex-shrink-0 ${
                  isSelected 
                    ? 'bg-white/10 text-brand-primary' 
                    : 'bg-brand-primary/10 text-brand-primary dark:bg-gray-700'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`font-bold mb-1 ${
                    isSelected ? 'text-white' : 'text-brand-navy dark:text-white'
                  }`}>
                    {cat.name}
                  </h3>
                  <p className={`text-xs ${
                    isSelected ? 'text-gray-300' : 'text-brand-body dark:text-gray-400'
                  }`}>
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
