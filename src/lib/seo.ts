import type { Metadata } from 'next';
import type { BlogContent, HomeContent, Lang } from '@/content/types';
import { LANGS } from '@/content/types';
import { BOOK_DELIVERY_OUTSIDE, BOOK_PRICE, OG_LOCALE, SITE_URL } from './site';
import { BOOK_SEO } from '@/content/bookSeo';

export type PageKey = 'home' | 'blog' | 'books' | 'privacy' | 'contact' | 'delete-account' | 'waitlist';
const PATH: Record<PageKey, string> = { home: '', blog: 'blog/', books: 'books/', privacy: 'privacy/', contact: 'contact/', 'delete-account': 'delete-account/', waitlist: 'waitlist/' };
export const urlOf = (lang: Lang, page: PageKey) => `${SITE_URL}/${lang}/${PATH[page]}`;

export const COPY: Record<Lang, Record<PageKey, { title: string; description: string }>> = {
  en: {
    home: { title: 'Thinkflies: Baby & Kids Brain Boosting Games and Books (3–5)', description: 'Brain boosting games, activity books and play kits for little ones aged 3–5 in Bangla and English. Screen-light thinking play that parents and kids do together.' },
    blog: { title: 'Why Thinkflies? Who it is for, and what children gain | Thinkflies', description: 'How small everyday problems grow big thinking — a plain guide for parents, grandparents and everyone who looks after a little one.' },
    books: { title: 'Kids Activity Book in Bangladesh (Age 3–5) | Brainy Bee', description: 'Brainy Bee is a 33-page kids activity book for ages 3–5 with brain games: mazes, logic puzzles, counting and colouring. Cash on delivery in Bangladesh.' },
    privacy: { title: 'Privacy Policy — Thinkflies', description: 'What Thinkflies keeps about you and your child, why, where it is stored and how to delete it.' },
    contact: { title: 'Contact — Thinkflies', description: 'Questions, ideas or a problem with the app? Write to the Thinkflies team.' },
    waitlist: { title: 'Join the Thinkflies waitlist', description: 'Leave your number and be first to know when Thinkflies, the free thinking-games app for children aged 3–5, is ready.' },
    'delete-account': { title: 'Delete my data — Thinkflies', description: 'A parent can erase everything Thinkflies stores online: child’s nickname and age, progress, gift details and the sign-in.' },
  },
  bn: {
    home: { title: 'Thinkflies: ৩–৫ বছরের বাচ্চাদের ব্রেইন গেম ও অ্যাক্টিভিটি বই', description: '৩–৫ বছরের বাচ্চাদের বুদ্ধির খেলা, অ্যাক্টিভিটি বই ও প্লে কিট — বাংলা ও ইংরেজিতে। বাবা-মা আর বাচ্চা একসাথে খেলেন।' },
    blog: { title: 'কেন Thinkflies? কাদের জন্য, আর বাচ্চারা কী পায় | Thinkflies', description: 'ঘরের ছোট ছোট সমস্যা কীভাবে বড় ভাবনা তৈরি করে — অভিভাবক, দাদা-দাদি ও শিশুর যত্ন নেওয়া সবার জন্য একটি সহজ গাইড।' },
    books: { title: 'বাচ্চাদের অ্যাক্টিভিটি বই (৩–৫ বছর) | মৌ-এর মগজ খেলা', description: 'বাচ্চাদের অ্যাক্টিভিটি ও বুদ্ধির খেলার বই: ৩৩ পৃষ্ঠায় গোলকধাঁধা, ধাঁধা, গোনা ও রং করা। ৩–৫ বছরের জন্য। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।' },
    privacy: { title: 'গোপনীয়তা নীতি — Thinkflies', description: 'Thinkflies আপনার ও আপনার শিশুর কী তথ্য রাখে, কেন রাখে, কোথায় থাকে আর কীভাবে মুছবেন।' },
    contact: { title: 'যোগাযোগ — Thinkflies', description: 'প্রশ্ন, পরামর্শ বা অ্যাপে সমস্যা? Thinkflies দলকে লিখুন।' },
    waitlist: { title: 'Thinkflies ওয়েটলিস্টে নাম লেখান', description: 'নম্বর দিন, ৩–৫ বছরের শিশুদের ফ্রি ভাবনার খেলার অ্যাপ Thinkflies চালু হলেই সবার আগে জানুন।' },
    'delete-account': { title: 'আমার তথ্য মুছুন — Thinkflies', description: 'অভিভাবক Thinkflies-র অনলাইনে রাখা সব তথ্য মুছে ফেলতে পারেন: শিশুর ডাকনাম ও বয়স, অগ্রগতি, উপহারের তথ্য ও সাইন-ইন।' },
  },
};

export function metaFor(lang: Lang, page: PageKey): Metadata {
  const { title, description } = COPY[lang][page];
  const canonical = urlOf(lang, page);
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [l, urlOf(l, page)]));
  languages['x-default'] = urlOf('en', page);
  const other = lang === 'en' ? 'bn' : 'en';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: page === 'blog' ? 'article' : 'website', url: canonical, siteName: 'Thinkflies', title, description,
      locale: OG_LOCALE[lang], alternateLocale: [OG_LOCALE[other]],
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Thinkflies — Jonu the firefly' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/og-image.png`] },
    robots: page === 'delete-account' ? { index: false, follow: true } : { index: true, follow: true },
  };
}

const ORG = { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Thinkflies', url: `${SITE_URL}/`, logo: `${SITE_URL}/favicon-192.png`, sameAs: ['https://www.facebook.com/profile.php?id=61596966071226'] };
const SITE = { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: 'Thinkflies', inLanguage: ['en', 'bn'], publisher: { '@id': `${SITE_URL}/#org` } };

export function homeLd(lang: Lang, c: HomeContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG, SITE,
      { '@type': 'MobileApplication', name: 'Thinkflies', operatingSystem: 'ANDROID', applicationCategory: 'EducationalApplication', description: COPY[lang].home.description, inLanguage: ['en', 'bn'], offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 5 }, url: urlOf(lang, 'home'), publisher: { '@id': `${SITE_URL}/#org` } },
      { '@type': 'FAQPage', mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

export function blogLd(lang: Lang, c: BlogContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG, SITE,
      { '@type': 'BlogPosting', headline: c.t.title, description: COPY[lang].blog.description, inLanguage: lang, mainEntityOfPage: urlOf(lang, 'blog'), image: `${SITE_URL}/og-image.png`, author: { '@id': `${SITE_URL}/#org` }, publisher: { '@id': `${SITE_URL}/#org` }, datePublished: '2026-11-10', dateModified: '2026-11-12' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Thinkflies', item: urlOf(lang, 'home') }, { '@type': 'ListItem', position: 2, name: c.t.title, item: urlOf(lang, 'blog') }] },
    ],
  };
}

export function booksLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG, SITE,
      { '@type': ['Book', 'Product'], name: lang === 'bn' ? 'মৌ-এর মগজ খেলা' : 'Buzzy’s Brain Games (Brainy Bee)', description: COPY[lang].books.description, image: `${SITE_URL}/images/books/brainy-bee${lang === 'en' ? '-en' : ''}-cover.webp`, inLanguage: lang, numberOfPages: 33, typicalAgeRange: '3-5', brand: { '@type': 'Brand', name: 'Thinkflies' }, offers: { '@type': 'Offer', price: String(BOOK_PRICE), priceCurrency: 'BDT', url: urlOf(lang, 'books'), availability: 'https://schema.org/InStock', shippingDetails: { '@type': 'OfferShippingDetails', shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'BD' }, shippingRate: { '@type': 'MonetaryAmount', maxValue: BOOK_DELIVERY_OUTSIDE, currency: 'BDT' } } } },
      { '@type': 'FAQPage', mainEntity: BOOK_SEO[lang].faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
}

/** JSON for a <script type="application/ld+json">: "<" is escaped so content can never close the tag. */
export const ldString = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
