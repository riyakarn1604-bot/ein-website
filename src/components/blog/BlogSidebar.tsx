import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, FileText } from 'lucide-react';
import type { BlogPostMeta } from '../../utils/blog';

interface BlogSidebarProps {
  categories: { name: string; count: number }[];
  popularPosts: BlogPostMeta[];
}

export const BlogSidebar: React.FC<BlogSidebarProps> = ({ categories, popularPosts }) => {
  return (
    <aside className="space-y-8 sticky top-28">
      {/* Search Widget */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-soft">
        <h3 className="font-bold text-brand-navy dark:text-white text-lg mb-4">Search</h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search articles..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-brand-navy dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
          />
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Categories Widget */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-soft">
        <h3 className="font-bold text-brand-navy dark:text-white text-lg mb-4">Categories</h3>
        <ul className="space-y-2">
          {categories.slice(0, 6).map((category) => (
            <li key={category.name}>
              <Link
                to={`/blog?category=${encodeURIComponent(category.name)}`}
                className="flex items-center justify-between py-2 text-brand-body dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors group"
              >
                <span className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-brand-primary transition-colors" />
                  {category.name}
                </span>
                <span className="bg-gray-100 dark:bg-gray-700 text-xs font-semibold px-2 py-1 rounded-full text-gray-500 dark:text-gray-400">
                  {category.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Articles Widget */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-soft">
        <h3 className="font-bold text-brand-navy dark:text-white text-lg mb-4">Popular Articles</h3>
        <div className="space-y-4">
          {popularPosts.slice(0, 4).map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="flex gap-4 group">
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                {post.featuredImage ? (
                  <img src={post.featuredImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-brand-primary/50"><FileText /></div>
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-brand-navy dark:text-white leading-snug group-hover:text-brand-primary transition-colors line-clamp-2 mb-1">
                  {post.title}
                </h4>
                <p className="text-xs text-gray-500">{new Date(post.date).toLocaleDateString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Widget */}
      <div className="bg-brand-navy rounded-3xl p-8 shadow-premium text-center relative overflow-hidden group">
        <div className="absolute inset-0 pattern-dots opacity-10"></div>
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative z-10">
          <div className="w-16 h-16 bg-brand-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-primary/30">
            <FileText className="w-8 h-8 text-brand-primary" />
          </div>
          <h3 className="font-extrabold text-white text-2xl mb-3">Need an EIN?</h3>
          <p className="text-gray-300 text-sm mb-6">
            Skip the paperwork. Get your US Employer Identification Number quickly and securely.
          </p>
          <Link to="/apply" className="block w-full py-3.5 px-4 bg-brand-primary text-white font-bold rounded-xl shadow-glow hover:bg-brand-primary/90 transition-all hover:scale-105 active:scale-95">
            Apply Now
          </Link>
        </div>
      </div>
    </aside>
  );
};
