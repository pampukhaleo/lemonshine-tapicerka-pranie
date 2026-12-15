export interface ContentBlock {
  type: 'paragraph' | 'image' | 'heading' | 'list';
  content: string;
  alt?: string; // for images
  caption?: string; // for images
  level?: number; // for headings (1-6)
  listType?: 'ordered' | 'unordered'; // for lists
  items?: string[]; // for lists
}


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
  mainPictureAlt?: string;
  html?: string; // treść z edytora wizualnego, zastępuje content
  stareAdresy?: string[]; // poprzednie adresy wpisu, przekierowują na nowy
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
  ctaLabel?: string;
  ctaLink?: string;
  faq?: { q: string; a: string }[];
}

// Wpisy: każdy plik w src/content/blog to jeden wpis (edycja w /adminpage/).
const pliki = import.meta.glob('../content/blog/*.json', { eager: true, import: 'default' }) as Record<string, BlogPost & { draft?: boolean }>;

export const blogPosts: BlogPost[] = Object.values(pliki)
  .filter((p) => p?.slug && !p.draft)
  .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || 0) - (a.id || 0));
