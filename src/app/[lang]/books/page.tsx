import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookStore } from '@/components/BookStore';
import { PageShell } from '@/components/PageShell';
import { asLang } from '@/lib/content';
import { BOOK_SEO } from '@/content/bookSeo';
import { booksLd, ldString, metaFor } from '@/lib/seo';

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = asLang((await params).lang);
  return l ? metaFor(l, 'books') : {};
}
export default async function Page({ params }: P) {
  const lang = asLang((await params).lang);
  if (!lang) notFound();
  const s = BOOK_SEO[lang];
  return (
    <PageShell lang={lang} page="books" wide>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(booksLd(lang)) }} />
      <BookStore lang={lang} />
      <section style={{ marginTop: 48, lineHeight: 1.7, maxWidth: 760 }}>
        <h2>{s.heading}</h2>
        <p>{s.intro}</p>
        <p>{lang === 'bn'
          ? <>বই ছাড়াও ঘরে খেলতে পারেন: <a href="/bn/blog/bacchader-buddhir-khela/">বাচ্চাদের বুদ্ধির খেলা, ঘরের জিনিস দিয়ে ১০টি</a></>
          : <>Also try at home: <a href="/en/blog/problem-solving-activities/">problem solving activities for preschoolers</a></>}</p>
        <h3>{s.skillsHeading}</h3>
        <ul>{s.skills.map((x) => <li key={x}>{x}</li>)}</ul>
        <h3>{s.faqHeading}</h3>
        {s.faqs.map(([q, a]) => (
          <div key={q}><h4 style={{ marginBottom: 4 }}>{q}</h4><p style={{ marginTop: 0 }}>{a}</p></div>
        ))}
      </section>
    </PageShell>
  );
}
