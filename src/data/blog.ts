export interface ContentBlock {
  type: 'paragraph' | 'image' | 'heading' | 'list';
  content: string;
  alt?: string; // for images
  caption?: string; // for images
  level?: number; // for headings (1-6)
  listType?: 'ordered' | 'unordered'; // for lists
  items?: string[]; // for lists
}

import posts from './blog.json';

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  content: ContentBlock[];
  mainPicture: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
  ctaLabel?: string;
  ctaLink?: string;
  faq?: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = posts as BlogPost[];
