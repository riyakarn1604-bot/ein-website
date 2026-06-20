import React from 'react';
import { Helmet } from 'react-helmet-async';
import type { BlogPost } from '../../utils/blog';

interface BlogSEOProps {
  post: BlogPost;
  url: string;
}

export const BlogSEO: React.FC<BlogSEOProps> = ({ post, url }) => {
  const siteName = 'EINPro';
  const defaultDesc = post.excerpt.substring(0, 155) + '...';
  const title = post.seoTitle || `${post.title} | ${siteName}`;
  const description = post.seoDescription || defaultDesc;
  const imageUrl = post.featuredImage 
    ? `${window.location.origin}${post.featuredImage}`
    : `${window.location.origin}/images/og-default.jpg`;
  
  const publishedDate = new Date(post.date).toISOString();
  const modifiedDate = post.lastUpdated ? new Date(post.lastUpdated).toISOString() : publishedDate;

  // 1. Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: post.title,
    description: description,
    image: imageUrl,
    author: {
      '@type': 'Person',
      name: post.author || 'EINPro Team',
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      logo: {
        '@type': 'ImageObject',
        url: `${window.location.origin}/images/logo.png`,
      },
    },
    datePublished: publishedDate,
    dateModified: modifiedDate,
  };

  // 2. FAQ Schema (if FAQs exist)
  const faqSchema = post.faqs && post.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  // 3. Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: window.location.origin,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${window.location.origin}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.categories[0] || 'Article',
        item: `${window.location.origin}/blog?category=${encodeURIComponent(post.categories[0] || '')}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: post.title,
        item: url,
      },
    ],
  };

  // 4. Organization Schema
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: window.location.origin,
    logo: `${window.location.origin}/images/logo.png`,
    sameAs: [
      'https://twitter.com/einpro',
      'https://linkedin.com/company/einpro'
    ]
  };

  return (
    <Helmet>
      {/* Basic HTML Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Article Specific Meta */}
      <meta property="article:published_time" content={publishedDate} />
      <meta property="article:modified_time" content={modifiedDate} />
      <meta property="article:author" content={post.author || 'EINPro Team'} />
      {post.tags.map(tag => (
        <meta property="article:tag" content={tag} key={tag} />
      ))}

      {/* JSON-LD Schemas */}
      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(orgSchema)}
      </script>
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  );
};
