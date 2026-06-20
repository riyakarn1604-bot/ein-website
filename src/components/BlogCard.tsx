import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar } from 'lucide-react';
import type { BlogPostMeta } from '../utils/blog';

interface BlogCardProps {
  post: BlogPostMeta;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-card hover:shadow-premium overflow-hidden transition-all duration-300 hover:-translate-y-2 border border-border dark:border-gray-700 flex flex-col h-full group">
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-700">
        {post.featuredImage ? (
          <img 
            src={post.featuredImage} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-primary/20 to-brand-navy/20 flex items-center justify-center">
            <span className="text-brand-navy/40 font-bold">EINPro</span>
          </div>
        )}
        
        {/* Category Badge Floating */}
        {post.categories && post.categories.length > 0 && (
          <div className="absolute top-4 left-4 z-10">
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-brand-primary shadow-sm uppercase tracking-wider">
              {post.categories[0]}
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        <Link to={`/blog/${post.slug}`} className="block flex-1">
          <h3 className="text-brand-navy dark:text-white font-extrabold text-xl mb-3 line-clamp-2 group-hover:text-brand-primary transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="text-brand-body dark:text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
        </Link>
        
        <div className="mt-auto pt-4 border-t border-border dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary text-xs font-bold">
              {post.author ? post.author.charAt(0) : 'E'}
            </div>
            <div>
              <p className="text-xs font-bold text-brand-navy dark:text-white line-clamp-1">{post.author || 'EINPro Team'}</p>
              <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 bg-gray-100 dark:bg-gray-700 px-2.5 py-1.5 rounded-lg">
            <Clock className="w-3 h-3 text-brand-primary" />
            {post.readingTime || '5 min'}
          </div>
        </div>
      </div>
    </div>
  );
};
