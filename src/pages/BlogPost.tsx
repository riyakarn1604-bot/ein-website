import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  getPostBySlug, 
  getAllCategories, 
  getRelatedPosts,
  extractHeadings,
  generateSlugId,
  type BlogPost 
} from '../utils/blog';

// Components
import Breadcrumb from '../components/Breadcrumb';
import { BlogSidebar } from '../components/blog/BlogSidebar';
import { BlogNewsletter } from '../components/blog/BlogNewsletter';
import { BlogCTA } from '../components/blog/BlogCTA';
import { RelatedPosts } from '../components/blog/RelatedPosts';
import { SocialShare } from '../components/blog/SocialShare';
import { BlogSEO } from '../components/blog/BlogSEO';
import { TableOfContents } from '../components/blog/TableOfContents';
import { FAQAccordion } from '../components/blog/FAQAccordion';
import { Clock, Calendar, ArrowRight, RefreshCcw } from 'lucide-react';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (slug) {
      getPostBySlug(slug).then(setPost);
      window.scrollTo(0, 0);
    }
  }, [slug]);

  // Derived data for sidebar/footer
  const categories = useMemo(() => getAllCategories(), []);
  const popularPosts = useMemo(() => getRelatedPosts(slug || '', 5), [slug]); 
  const relatedPosts = useMemo(() => getRelatedPosts(slug || '', 3), [slug]);
  const headings = useMemo(() => post ? extractHeadings(post.content) : [], [post]);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-brand-bg dark:bg-gray-900">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin mb-4"></div>
          <p className="text-brand-body dark:text-gray-400 font-medium">Loading article...</p>
        </div>
      </div>
    );
  }

  // Pre-process markdown to insert CTAs
  const insertCTAs = (content: string) => {
    const headingMatches = [...content.matchAll(/\n## /g)];
    if (headingMatches.length > 1) {
      const middleIdx = Math.floor(headingMatches.length / 2);
      const insertPosition = headingMatches[middleIdx].index;
      if (insertPosition) {
        const part1 = content.slice(0, insertPosition);
        const part2 = content.slice(insertPosition);
        return `${part1}\n\n<BlogCTAMarker />\n\n${part2}`;
      }
    }
    return content;
  };

  const processedContent = insertCTAs(post.content);

  // Fallback FAQs if not defined in front-matter
  const getDynamicFAQs = () => {
    if (post.faqs && post.faqs.length > 0) return post.faqs;
    return [
      { question: "What is an EIN?", answer: "An Employer Identification Number (EIN) is a unique nine-digit number assigned by the IRS to business entities operating in the United States for the purposes of identification." },
      { question: "How long does it take to get an EIN?", answer: "When applying online through EINPro, your application is processed securely, and in many cases, you can receive your EIN confirmation letter (CP575 or 147C) very quickly depending on IRS processing times." },
      { question: "Can I apply without an SSN?", answer: "Yes! Non-US residents and foreign founders can apply for an EIN without a Social Security Number (SSN) or ITIN. We specialize in processing these applications." },
      { question: "Is an EIN free from the IRS?", answer: "Yes, the IRS issues EINs for free. Services like EINPro charge a fee to handle the complex paperwork, act as your third-party designee, ensure compliance, and expedite the process, especially for complex or international applications." }
    ];
  };

  // Custom renderers for ReactMarkdown
  const markdownComponents: any = {
    h2: ({node, children, ...props}: any) => {
      const id = generateSlugId(String(children));
      return <h2 id={id} className="text-3xl font-extrabold text-brand-navy dark:text-white mt-12 mb-6 border-l-4 border-brand-primary pl-4 scroll-mt-32" {...props}>{children}</h2>;
    },
    h3: ({node, children, ...props}: any) => {
      const id = generateSlugId(String(children));
      return <h3 id={id} className="text-2xl font-bold text-brand-navy dark:text-white mt-8 mb-4 border-l-4 border-brand-accent/50 pl-4 scroll-mt-32" {...props}>{children}</h3>;
    },
    p: ({node, children, ...props}: any) => {
      if (children && Array.isArray(children) && children[0] === '<BlogCTAMarker />') return <BlogCTA />;
      if (children === '<BlogCTAMarker />') return <BlogCTA />;
      return <p className="text-lg leading-relaxed text-brand-body dark:text-gray-300 mb-6" {...props}>{children}</p>;
    },
    ul: ({node, ...props}: any) => <ul className="list-none space-y-3 mb-6 ml-2" {...props} />,
    li: ({node, children, ...props}: any) => (
      <li className="flex items-start gap-3 text-lg text-brand-body dark:text-gray-300" {...props}>
        <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2.5 flex-shrink-0"></span>
        <span>{children}</span>
      </li>
    ),
    blockquote: ({node, ...props}: any) => (
      <blockquote className="my-8 p-6 bg-brand-primary/5 dark:bg-gray-800 border-l-4 border-brand-primary rounded-r-2xl italic text-lg text-brand-navy dark:text-gray-200" {...props} />
    ),
    table: ({node, ...props}: any) => (
      <div className="overflow-x-auto my-8 rounded-2xl border border-border dark:border-gray-700 shadow-sm">
        <table className="w-full text-left border-collapse" {...props} />
      </div>
    ),
    th: ({node, ...props}: any) => <th className="bg-gray-50 dark:bg-gray-800 p-4 font-bold text-brand-navy dark:text-white border-b border-border dark:border-gray-700" {...props} />,
    td: ({node, ...props}: any) => <td className="p-4 border-b border-border dark:border-gray-700 text-brand-body dark:text-gray-300" {...props} />,
    img: ({node, ...props}: any) => <img className="w-full rounded-2xl shadow-md my-8" {...props} />,
    a: ({node, href, children, ...props}: any) => {
      // CTA internal links
      if (href && href.startsWith('/apply')) {
        return (
          <Link to={href} className="inline-flex items-center gap-2 px-6 py-3 bg-brand-primary text-white font-bold rounded-xl shadow-glow hover:bg-brand-primary/90 transition-all hover:scale-105 my-4 no-underline" {...props}>
            {children} <ArrowRight className="w-4 h-4" />
          </Link>
        );
      }
      // External authority links
      if (href && href.startsWith('http') && !href.includes(window.location.hostname)) {
        return <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-accent underline underline-offset-4 decoration-brand-primary/30 transition-colors font-medium" {...props}>{children}</a>;
      }
      return <a href={href} className="text-brand-primary hover:text-brand-accent underline underline-offset-4 decoration-brand-primary/30 transition-colors font-medium" {...props}>{children}</a>;
    },
    code: ({node, inline, ...props}: any) => (
      inline 
        ? <code className="bg-gray-100 dark:bg-gray-800 text-brand-accent dark:text-red-400 px-1.5 py-0.5 rounded-md font-mono text-sm" {...props} />
        : <code className="block bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto font-mono text-sm my-6 shadow-inner" {...props} />
    )
  };

  const publishDate = new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const updateDate = post.lastUpdated ? new Date(post.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : publishDate;

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Dynamic SEO Tags & Schema */}
      <BlogSEO post={post} url={window.location.href} />

      {/* Top Header Section */}
      <section className="bg-brand-bg dark:bg-gray-900 pt-32 pb-16 border-b border-border dark:border-gray-800 relative">
        <div className="absolute inset-0 pattern-dots opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.categories[0] || 'Article', href: `/blog?category=${encodeURIComponent(post.categories[0] || '')}` },
              { label: post.title },
            ]}
          />
          
          <div className="max-w-4xl mt-8">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {post.categories.map((c) => (
                <Link key={c} to={`/blog?category=${encodeURIComponent(c)}`} className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm tracking-wide uppercase hover:bg-brand-primary hover:text-white transition-colors">
                  {c}
                </Link>
              ))}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-navy dark:text-white leading-tight mb-8 tracking-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary text-lg font-bold shadow-sm">
                  {post.author ? post.author.charAt(0) : 'E'}
                </div>
                <div>
                  <p className="font-bold text-brand-navy dark:text-white">{post.author || 'EINPro Team'}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-brand-body dark:text-gray-400 mt-0.5">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Published: {publishDate}</span>
                    {publishDate !== updateDate && (
                      <span className="flex items-center gap-1.5 text-brand-primary"><RefreshCcw className="w-3.5 h-3.5" /> Updated: {updateDate}</span>
                    )}
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readingTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Column: Article Content */}
          <article className="lg:w-[68%]">
            {post.featuredImage && (
              <div className="rounded-3xl overflow-hidden mb-12 shadow-premium border border-border dark:border-gray-800">
                <img src={post.featuredImage} alt={post.title} className="w-full h-auto max-h-[500px] object-cover" />
              </div>
            )}
            
            {/* Top CTA */}
            <BlogCTA />
            
            {/* Mobile TOC */}
            <div className="lg:hidden mb-8">
              <TableOfContents headings={headings} />
            </div>
            
            <div className="blog-prose w-full">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {processedContent}
              </ReactMarkdown>
            </div>
            
            {/* FAQ Section */}
            <FAQAccordion faqs={getDynamicFAQs()} />
            
            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border dark:border-gray-800">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-brand-navy dark:text-white mr-2">Tags:</span>
                {post.tags.map((t) => (
                  <Link key={t} to={`/blog?tag=${encodeURIComponent(t)}`} className="px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-medium hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                    #{t}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Social Share Component */}
            <SocialShare url={window.location.href} title={post.title} />
            
            {/* Bottom Author Box */}
            <div className="bg-brand-bg dark:bg-gray-800/50 rounded-3xl p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left mt-8 border border-border dark:border-gray-800">
              <div className="w-20 h-20 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary text-2xl font-bold flex-shrink-0">
                {post.author ? post.author.charAt(0) : 'E'}
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-navy dark:text-white mb-2">About {post.author || 'EINPro Team'}</h4>
                <p className="text-brand-body dark:text-gray-300">
                  Business formation and tax compliance expert helping entrepreneurs worldwide navigate the complexities of US business registration.
                </p>
              </div>
            </div>
          </article>

          {/* Right Column: Sidebar */}
          <div className="lg:w-[32%] space-y-8">
            <div className="hidden lg:block">
              <TableOfContents headings={headings} />
            </div>
            <BlogSidebar categories={categories} popularPosts={popularPosts} />
          </div>
          
        </div>
      </section>

      {/* Bottom Sections */}
      <RelatedPosts posts={relatedPosts} />
      <BlogNewsletter />
      
      {/* Final CTA Footer Banner */}
      <div className="bg-brand-primary py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to secure your EIN?</h2>
            <p className="text-white/80">Join thousands of successful businesses who trusted EINPro.</p>
          </div>
          <Link to="/apply" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-primary font-bold rounded-xl hover:bg-brand-bg transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 whitespace-nowrap">
            Start Application <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
