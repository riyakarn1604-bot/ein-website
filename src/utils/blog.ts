// src/utils/blog.ts
// Simple front‑matter parser for Vite (no Node Buffer)
// The markdown files are imported as raw strings via import.meta.glob.

export interface BlogPostMeta {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  featuredImage: string;
  categories: string[];
  tags: string[];
  author?: string;
  readingTime?: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  lastUpdated?: string;
  faqs?: { question: string; answer: string }[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

// Helper: very basic YAML‑like parsing (key: value) – sufficient for our front‑matter.
function parseYaml(yaml: string): Record<string, any> {
  const lines = yaml.split(/\n/);
  const result: Record<string, any> = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    let value: any = trimmed.slice(colonIdx + 1).trim();
    // Remove surrounding quotes if present
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith('\'') && value.endsWith('\''))) {
      value = value.slice(1, -1);
    }
    // Parse arrays like ["a", "b"]
    if (value.startsWith('[') && value.endsWith(']')) {
      try {
        value = JSON.parse(value.replace(/'/g, '"'));
      } catch {
        // fallback to split by comma
        value = value.slice(1, -1).split(',').map((v: string) => v.trim().replace(/^['\"]|['\"]$/g, ''));
      }
    }
    result[key] = value;
  }
  return result;
}

// Split raw markdown into front‑matter and content.
function splitFrontMatter(raw: string): { data: Record<string, any>; content: string } {
  const fmRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = raw.match(fmRegex);
  if (!match) {
    return { data: {}, content: raw };
  }
  const [, yaml, content] = match;
  const data = parseYaml(yaml);
  return { data, content };
}

// Load all markdown files eagerly as raw strings.
const modules = import.meta.glob('../data/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// Build metadata array for the list page.
export const allPostsMeta: BlogPostMeta[] = Object.entries(modules)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()?.replace('.md', '') ?? '';
    const { data, content } = splitFrontMatter(raw);
    return {
      title: data.title ?? slug,
      slug: data.slug ?? slug,
      date: data.date ?? '',
      excerpt: data.excerpt ?? '',
      featuredImage: data.featuredImage ?? '',
      categories: data.categories ?? [],
      tags: data.tags ?? [],
      author: data.author ?? 'EINPro Team',
      readingTime: data.readingTime || calculateReadingTime(content),
      featured: data.featured === true || data.featured === 'true',
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      lastUpdated: data.lastUpdated,
      faqs: data.faqs,
    } as BlogPostMeta;
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

// Fetch a single post by slug.
export const getPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  const key = `../data/blog/${slug}.md`;
  const raw = modules[key];
  if (!raw) return null;
  const { data, content } = splitFrontMatter(raw);
  const meta: BlogPostMeta = {
    title: data.title ?? slug,
    slug: data.slug ?? slug,
    date: data.date ?? '',
    excerpt: data.excerpt ?? '',
    featuredImage: data.featuredImage ?? '',
    categories: data.categories ?? [],
    tags: data.tags ?? [],
    author: data.author ?? 'EINPro Team',
    readingTime: data.readingTime || calculateReadingTime(content),
    featured: data.featured === true || data.featured === 'true',
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    lastUpdated: data.lastUpdated,
    faqs: data.faqs,
  };
  return { ...meta, content };
};

// Helper functions for the redesigned blog section

export const calculateReadingTime = (content: string): string => {
  const words = content.trim().split(/\s+/).length;
  const time = Math.ceil(words / 200); // Average reading speed
  return `${time} min read`;
};

export const generateSlugId = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const extractHeadings = (content: string): { id: string; title: string; level: number }[] => {
  const headings: { id: string; title: string; level: number }[] = [];
  const lines = content.split('\n');
  
  lines.forEach(line => {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const title = match[2].trim();
      const id = generateSlugId(title);
      headings.push({ id, title, level });
    }
  });
  
  return headings;
};

export const getAllCategories = (): { name: string; count: number }[] => {
  const categoryCounts: Record<string, number> = {};
  allPostsMeta.forEach(post => {
    post.categories.forEach(cat => {
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });
  });
  
  return Object.entries(categoryCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
};

export const getPostsByCategory = (category: string): BlogPostMeta[] => {
  return allPostsMeta.filter(post => post.categories.includes(category));
};

export const getFeaturedPost = (): BlogPostMeta | null => {
  return allPostsMeta.find(post => post.featured) || allPostsMeta[0] || null;
};

export const getRelatedPosts = (currentSlug: string, limit: number = 3): BlogPostMeta[] => {
  const currentPost = allPostsMeta.find(p => p.slug === currentSlug);
  if (!currentPost) return [];
  
  // Calculate a simple relevancy score based on shared categories and tags
  const scoredPosts = allPostsMeta
    .filter(p => p.slug !== currentSlug)
    .map(post => {
      let score = 0;
      // 2 points for shared category
      post.categories.forEach(c => {
        if (currentPost.categories.includes(c)) score += 2;
      });
      // 1 point for shared tag
      post.tags.forEach(t => {
        if (currentPost.tags.includes(t)) score += 1;
      });
      return { post, score };
    });
    
  // Sort by score (desc), then date (desc)
  scoredPosts.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.post.date < b.post.date ? 1 : -1;
  });
  
  return scoredPosts.slice(0, limit).map(item => item.post);
};
