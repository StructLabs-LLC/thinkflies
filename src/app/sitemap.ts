import type { MetadataRoute } from 'next';
import { posts } from '@/content/posts';
import { LANGS } from '@/content/types';
import { SITE_URL } from '@/lib/site';
import { urlOf, type PageKey } from '@/lib/seo';

export const dynamic = 'force-static';
const PAGES: PageKey[] = ['home', 'blog', 'books', 'privacy', 'contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) =>
    LANGS.map((l) => ({
      url: urlOf(l, p),
      lastModified: '2026-12-26',
      changeFrequency: p === 'home' ? ('weekly' as const) : ('monthly' as const),
      priority: p === 'home' ? 1 : p === 'books' ? 0.9 : p === 'blog' ? 0.8 : 0.4,
      alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, urlOf(x, p)])) },
    })),
  ).concat(LANGS.map((l) => ({ url: `${SITE_URL}/${l}/chart/`, lastModified: '2027-01-01', changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: {} } })), posts.map((p) => ({ url: `${SITE_URL}/${p.lang}/blog/${p.slug}/`, lastModified: '2027-01-01', changeFrequency: 'monthly' as const, priority: 0.7, alternates: { languages: {} } })), [{ url: `${SITE_URL}/`, lastModified: '2026-12-26', changeFrequency: 'monthly', priority: 0.5, alternates: { languages: {} } }]);
}
