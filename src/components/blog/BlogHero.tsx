import React from 'react';
import { Search } from 'lucide-react';
import clsx from 'clsx';

interface BlogHeroProps {
  search: string;
  setSearch: (value: string) => void;
  categories: { name: string; count: number }[];
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
}

export const BlogHero: React.FC<BlogHeroProps> = ({
  search,
  setSearch,
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <section className="pt-32 pb-16 relative overflow-hidden bg-white dark:bg-gray-900 border-b border-border">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-20 -left-20 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 pattern-dots opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-navy dark:text-white mb-6 tracking-tight">
          EIN Resources & <span className="text-brand-primary">Business Guides</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-body dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Expert guides on EIN applications, IRS compliance, business registration, LLC setup, and tax identification requirements.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-primary transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search articles, guides, and resources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border dark:border-gray-700 bg-white dark:bg-gray-800 text-brand-navy dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary transition-all shadow-sm text-lg"
            />
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedCategory(null)}
            className={clsx(
              "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm",
              selectedCategory === null
                ? "bg-brand-navy text-white shadow-md scale-105"
                : "bg-white dark:bg-gray-800 text-brand-body dark:text-gray-300 border border-border dark:border-gray-700 hover:border-brand-primary hover:text-brand-primary"
            )}
          >
            All Articles
          </button>
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={clsx(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm flex items-center gap-2",
                selectedCategory === category.name
                  ? "bg-brand-navy text-white shadow-md scale-105"
                  : "bg-white dark:bg-gray-800 text-brand-body dark:text-gray-300 border border-border dark:border-gray-700 hover:border-brand-primary hover:text-brand-primary"
              )}
            >
              {category.name}
              <span className={clsx(
                "px-2 py-0.5 rounded-full text-xs",
                selectedCategory === category.name
                  ? "bg-white/20 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
              )}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
