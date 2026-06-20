import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import type { BlogPostMeta } from '../../utils/blog';

interface FeaturedPostProps {
  post: BlogPostMeta;
}

export const FeaturedPost: React.FC<FeaturedPostProps> = ({ post }) => {
  if (!post) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-16">
      <Link to={`/blog/${post.slug}`} className="block group">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-4 sm:p-6 shadow-premium border border-border dark:border-gray-700 flex flex-col lg:flex-row gap-8 transition-transform duration-300 hover:-translate-y-2">
          
          {/* Image Container */}
          <div className="lg:w-1/2 overflow-hidden rounded-2xl relative aspect-[16/10] lg:aspect-auto">
            {post.featuredImage ? (
              <img 
                src={post.featuredImage} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-brand-primary/20 to-brand-navy/20 flex items-center justify-center">
                <span className="text-brand-navy/40 font-bold text-xl">Featured Article</span>
              </div>
            )}
            <div className="absolute top-4 left-4">
              <span className="bg-white/90 backdrop-blur-sm text-brand-navy font-bold px-4 py-1.5 rounded-full text-sm shadow-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse-soft"></span>
                Featured
              </span>
            </div>
          </div>

          {/* Content Container */}
          <div className="lg:w-1/2 flex flex-col justify-center py-4 lg:py-8 lg:pr-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {post.categories.slice(0, 2).map((cat) => (
                <span key={cat} className="text-xs font-bold px-3 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary uppercase tracking-wider">
                  {cat}
                </span>
              ))}
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy dark:text-white leading-tight mb-4 group-hover:text-brand-primary transition-colors">
              {post.title}
            </h2>
            
            <p className="text-lg text-brand-body dark:text-gray-300 mb-8 line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>
            
            <div className="mt-auto pt-6 border-t border-border dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary font-bold">
                    {post.author ? post.author.charAt(0) : 'E'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-navy dark:text-white">{post.author || 'EINPro Team'}</p>
                    <div className="flex items-center gap-3 text-xs text-brand-body dark:text-gray-400 mt-0.5">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readingTime || '5 min read'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="hidden sm:flex w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700 items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-sm">
                <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform duration-300" />
              </div>
            </div>
          </div>
          
        </div>
      </Link>
    </div>
  );
};
