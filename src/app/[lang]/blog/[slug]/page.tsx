import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FB_URL, posts } from '@/content/posts';
import { SITE_URL } from '@/lib/site';
import { ldString } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return posts.filter((p) => p.lang === params.lang).map((p) => ({ slug: p.slug }));
}

type P = { params: Promise<{ lang: string; slug: string }> };
const find = async (params: P['params']) => {
  const { lang, slug } = await params;
  return posts.find((p) => p.lang === lang && p.slug === slug);
};
const urlFor = (lang: string, slug: string) => `${SITE_URL}/${lang}/blog/${slug}/`;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  const url = urlFor(p.lang, p.slug);
  return {
    title: { absolute: p.seoTitle },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, siteName: 'Thinkflies', title: p.title, description: p.description, images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }] },
  };
}

export default async function Page({ params }: P) {
  const p = await find(params);
  if (!p) notFound();
  const bn = p.lang === 'bn';
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, inLanguage: p.lang, mainEntityOfPage: urlFor(p.lang, p.slug), image: `${SITE_URL}/og-image.png`, author: { '@type': 'Organization', name: 'Thinkflies', url: `${SITE_URL}/` }, datePublished: '2027-01-01' };
  return (
    <div lang={p.lang} className="hm-post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(ld) }} />
      <header>
        <a className="brand" href={`/${p.lang}/`}>Think<span>flies</span></a>
        <a href={`/${p.lang}/blog/`}>{bn ? '← ব্লগ' : '← Blog'}</a>
      </header>
      <article>
        <h1>{p.title}</h1>
        <p className="by">{p.byline}</p>
        <div dangerouslySetInnerHTML={{ __html: p.html }} />
      </article>
      <footer>
        <a href={`/${p.lang}/`}>{bn ? 'হোম' : 'Home'}</a>
        <a href={FB_URL}>Facebook</a>
        <a href="https://structlabs.io/">StructLabs.io</a>
        <a href={`/${p.lang}/privacy/`}>{bn ? 'গোপনীয়তা' : 'Privacy'}</a>
      </footer>
    </div>
  );
}
