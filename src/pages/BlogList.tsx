import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Fuse from 'fuse.js';
import { Helmet } from 'react-helmet-async';
import { 
  allPostsMeta, 
  type BlogPostMeta, 
  getAllCategories, 
  getFeaturedPost 
} from '../utils/blog';

// Components
import { BlogHero } from '../components/blog/BlogHero';
import { FeaturedPost } from '../components/blog/FeaturedPost';
import { CategoryGrid } from '../components/blog/CategoryGrid';
import { BlogNewsletter } from '../components/blog/BlogNewsletter';
import { BlogCard } from '../components/BlogCard';
import { ArrowRight } from 'lucide-react';

const BlogList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const location = useLocation();

  // Handle URL query parameters for category and tag
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryQuery = params.get('category');
    const tagQuery = params.get('tag');
    
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
      setSelectedTag(null);
    }
    if (tagQuery) {
      setSelectedTag(tagQuery);
      setSelectedCategory(null);
    }
    
    if ((categoryQuery || tagQuery) && document.getElementById('blog-grid')) {
      document.getElementById('blog-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.search]);

  // Derived data
  const categories = useMemo(() => {
    // Explicitly mapping to requested categories
    const targetCategories = [
      'EIN Basics', 'EIN Application', 'EIN For LLC', 
      'EIN for Corporations', 'EIN for Non-US Residents', 
      'IRS Compliance', 'Business Taxes', 'Nonprofits'
    ];
    
    // Some logic to normalize our existing generated categories to match request exactly
    // In a real DB this would be handled there, but we map dynamically here
    return getAllCategories().filter(cat => 
      targetCategories.includes(cat.name) || 
      cat.name === 'Corporations' || 
      cat.name === 'EIN For Non-US Residents' ||
      cat.name === 'EIN For LLC'
    ).map(cat => ({
      ...cat,
      name: cat.name === 'Corporations' ? 'EIN for Corporations' : 
            cat.name === 'EIN For Non-US Residents' ? 'EIN for Non-US Residents' : 
            cat.name === 'EIN For LLC' ? 'EIN for LLC' : cat.name
    }));
  }, []);

  const featuredPost = useMemo(() => getFeaturedPost(), []);
  
  const gridPosts = useMemo(() => {
    if (search.trim() || selectedCategory || selectedTag) {
      return allPostsMeta; 
    }
    return allPostsMeta.filter(post => post.slug !== featuredPost?.slug);
  }, [search, selectedCategory, selectedTag, featuredPost]);

  // Enhanced Search functionality
  const fuse = useMemo(() => {
    return new Fuse(gridPosts, {
      keys: [
        { name: 'title', weight: 3 },
        { name: 'seoTitle', weight: 2 },
        { name: 'seoDescription', weight: 1.5 },
        { name: 'excerpt', weight: 1 },
        { name: 'categories', weight: 2 },
        { name: 'tags', weight: 2 }
      ],
      includeScore: true,
      threshold: 0.3,
      ignoreLocation: true,
    });
  }, [gridPosts]);

  // Filter posts
  const filteredPosts: BlogPostMeta[] = useMemo(() => {
    let result = gridPosts;
    
    if (search.trim()) {
      result = fuse.search(search).map(r => r.item);
    }
    
    if (selectedCategory) {
      const searchCat = selectedCategory.toLowerCase().replace('for', 'For');
      result = result.filter(post => post.categories.some(c => c.toLowerCase() === selectedCategory.toLowerCase() || c === searchCat));
    }
    
    if (selectedTag) {
      result = result.filter(post => post.tags.includes(selectedTag));
    }
    
    return result;
  }, [gridPosts, search, selectedCategory, selectedTag, fuse]);

  // JSON-LD Organization Schema for the blog home
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EINPro',
    url: window.location.origin,
    logo: `${window.location.origin}/images/logo.png`,
  };

  return (
    <main className="bg-brand-bg dark:bg-gray-900 min-h-screen pb-0">
      <Helmet>
        <title>EIN Resources, Guides & IRS Updates | EINPro Blog</title>
        <meta name="description" content="Expert guides on EIN applications, IRS compliance, business registration, LLC setup, and tax identification requirements." />
        <link rel="canonical" href={`${window.location.origin}/blog`} />
        <script type="application/ld+json">
          {JSON.stringify(orgSchema)}
        </script>
      </Helmet>

      {/* 1. Hero Section */}
      <BlogHero 
        search={search}
        setSearch={(val) => { setSearch(val); setSelectedTag(null); }}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={(cat) => { setSelectedCategory(cat); setSelectedTag(null); }}
      />

      {/* 2. Featured Post */}
      {!search && !selectedCategory && !selectedTag && featuredPost && (
        <FeaturedPost post={featuredPost} />
      )}

      {/* 3. Blog Grid Section */}
      <section id="blog-grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-brand-navy dark:text-white">
              {search ? 'Search Results' : selectedTag ? `Tag: #${selectedTag}` : selectedCategory ? `${selectedCategory} Articles` : 'Latest Articles'}
            </h2>
            <span className="text-brand-body dark:text-gray-400 font-medium bg-white dark:bg-gray-800 px-4 py-1.5 rounded-full border border-border dark:border-gray-700 shadow-sm">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-border dark:border-gray-700 shadow-sm">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-navy dark:text-white mb-2">No matching articles found</h3>
              <p className="text-brand-body dark:text-gray-400 max-w-md mx-auto mb-8">
                We couldn't find any articles matching your current search, category, or tag filters.
              </p>
              <button 
                onClick={() => { setSearch(''); setSelectedCategory(null); setSelectedTag(null); }}
                className="btn-primary"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Category Grid Section */}
      <CategoryGrid 
        onSelectCategory={(cat) => {
          setSelectedCategory(cat === selectedCategory ? null : cat);
          setSelectedTag(null);
          document.getElementById('blog-grid')?.scrollIntoView({ behavior: 'smooth' });
        }}
        selectedCategory={selectedCategory}
      />

      {/* 5. Newsletter Section */}
      <BlogNewsletter />

      {/* 6. CTA Banner */}
      <div className="bg-brand-primary py-12 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Ready to officially start your business?</h2>
          <Link to="/apply" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-primary font-bold rounded-xl hover:bg-brand-bg transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1">
            Apply for Your EIN Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BlogList;
