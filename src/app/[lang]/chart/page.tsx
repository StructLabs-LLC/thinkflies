import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrintButton } from '@/components/PrintButton';
import { asLang } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

const C = {
  bn: {
    title: "৭ দিনে মোবাইল কমান",
    kicker: "বাচ্চা ও মা-বাবার জন্য সহজ চার্ট", done: 'বয়াম ভরে গেছে! আমরা পেরেছি!', sign: 'মা/বাবার সই', me: 'আমি', parent: 'মা/বাবা',
    how: "প্রতিদিন নিচের একটা কাজ করুন। কাজ হলে বাচ্চা সেই দিনের জোনাকিতে রং করবে, আর মা/বাবা টিক দেবেন। আগের দিনের কাজগুলোও চালু রাখুন।",
    bed: "ফোন রাখার কাগজের খাপ", gift: "আপনার বাচ্চা সাত দিনের কাজগুলো ঠিকভাবে করতে পারলে আপনাদের জন্য থাকছে আমাদের একটি বিশেষ উপহার! পূরণ করা চার্টের ছবি (বাচ্চার নাম ঢেকে) হোয়াটসঅ্যাপে পাঠান: 01929-829031", tick: "মা/বাবার টিক: হয়েছে", hush: "এখন ফোন বন্ধ, খেলার সময়", cut: '✂ বাইরের দাগ ধরে কাটুন, দাগে ভাঁজ করে নিচের অংশ ওপরে তুলুন, তারপর দুই পাশে আঠা দিন', fold: 'এই দাগে ভাঁজ করে কম্বলটা ওপরে তোলো', glue: 'আঠা', safe: "খাওয়া বা খেলার সময় ফোনটা এই খাপে রাখুন। চার্জে থাকা ফোন রাখবেন না।",
    seo: 'বাচ্চার মোবাইল কমানোর ৭ দিনের চার্ট (ফ্রি প্রিন্ট) | Thinkflies',
    desc: 'দেয়ালে লাগানোর মতো ফ্রি চার্ট: ৩–৫ বছরের বাচ্চার মোবাইল কমাতে প্রতিদিন একটা ছোট কাজ।',
    lead: 'প্রতিদিন একটা ছোট কাজ। কাজ হলেই একটা জোনাকিতে রং করো, আর তার আলো জ্বালাও!',
    name: 'বাচ্চার নাম', day: 'দিন', task: 'আজকের কাজ', star: 'তারা', print: 'প্রিন্ট করুন', more: 'পুরো লেখাটা পড়ুন',
    days: ['১', '২', '৩', '৪', '৫', '৬', '৭'],
    tasks: ['আজ খেয়াল করি, ফোন কখন হাতে নিই', 'এক বেলা ফোন ছাড়া খাই', 'খেতে খেতে গল্প শুনি', '১০ মিনিট একসাথে খেলি', 'ঘুমের আগে ফোন দূরে রাখি', 'বাচ্চা আজ খেলা বেছে নেবে', 'ভালো লাগা খেলাটা আবার খেলি'],
  },
  en: {
    title: "Less phone in 7 days",
    kicker: "A simple chart for child and parent", done: 'The jar is full! We did it!', sign: "Parent's signature", me: 'Me', parent: 'Parent',
    how: "Do one task below each day. When it is done, your child colours that day's firefly and a parent ticks the box. Keep doing the earlier tasks too.",
    bed: "A paper pocket for the phone", gift: "If your child completes all seven days, we have a special gift for you! Send a photo of the finished chart (cover your child's name) on WhatsApp: +8801929829031", tick: "Parent tick: done", hush: "Phone away, time to play", cut: '✂ Cut along the outer line, fold the bottom part up, then glue both sides', fold: 'Fold here and pull the blanket up', glue: 'glue', safe: "Put the phone in this pocket at meals and playtime. Never put a charging phone in it.",
    seo: 'Free printable 7-day screen time chart for preschoolers | Thinkflies',
    desc: 'A free chart for the wall: one small step a day to help a 3 to 5 year old spend less time on the phone.',
    lead: 'One small step a day. Done? Colour a firefly and switch its light on!',
    name: "Child's name", day: 'Day', task: "Today's step", star: 'Star', print: 'Print', more: 'Read the article',
    days: ['1', '2', '3', '4', '5', '6', '7'],
    tasks: ['See when the phone comes out', 'Eat one meal without a phone', 'Hear a story while we eat', 'Play together for 10 minutes', 'Put the phone away before bed', 'Your child chooses the game', 'Do the most fun one again'],
  },
};
const ICONS = ['👀', '🍽️', '📖', '🤸', '🌙', '🎲', '💛'];
const TINTS = ['#FFF0C2', '#FFE1D6', '#DDEFE3', '#E3EEF9', '#ECE6FA', '#FFE9F0', '#FFF0C2'];

function Fly({ size, lit }: { size: number; lit?: boolean }) {
  const line = { stroke: '#111', strokeWidth: 3 };
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      {lit && <circle cx="60" cy="80" r="40" fill="#FFB82E" opacity=".35" />}
      <ellipse cx="34" cy="60" rx="22" ry="13" transform="rotate(-28 34 60)" fill="#fff" {...line} />
      <ellipse cx="86" cy="60" rx="22" ry="13" transform="rotate(28 86 60)" fill="#fff" {...line} />
      <ellipse cx="60" cy="82" rx="20" ry="23" fill={lit ? '#FFB82E' : '#fff'} {...line} strokeDasharray={lit ? undefined : '6 5'} />
      <path d="M52 30Q46 14 34 14M68 30Q74 14 86 14" fill="none" {...line} strokeLinecap="round" />
      <circle cx="60" cy="46" r="20" fill="#fff" {...line} />
      <circle cx="53" cy="43" r="3.5" fill="#111" /><circle cx="67" cy="43" r="3.5" fill="#111" />
      <path d="M52 52Q60 59 68 52" fill="none" {...line} strokeLinecap="round" />
    </svg>
  );
}

const post = { bn: '/bn/blog/mobile-asokti/', en: '/en/blog/problem-solving-activities/' };

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = asLang((await params).lang);
  if (!l) return {};
  const url = `${SITE_URL}/${l}/chart/`;
  return { title: { absolute: C[l].seo }, description: C[l].desc, alternates: { canonical: url, languages: { bn: `${SITE_URL}/bn/chart/`, en: `${SITE_URL}/en/chart/` } } };
}

export default async function Page({ params }: P) {
  const lang = asLang((await params).lang);
  if (!lang) notFound();
  const c = C[lang];
  return (
    <div lang={lang} className="hm-post hm-chart">
      <header className="noprint">
        <a className="brand" href={`/${lang}/`}>Think<span>flies</span></a>
        <a href={post[lang]}>{c.more}</a>
      </header>
      <article className="sheet">
        <div className="sky">
          <Fly size={96} lit />
          <div>
            <span>{c.kicker}</span>
            <h1>{c.title}</h1>
            <p>{c.how}</p>
          </div>
        </div>
        <p className="name">{c.name}: <i /></p>
        <div className="lid" />
        <ol className="jar">
          {c.tasks.map((t, i) => (
            <li key={t}>
              <small>{c.day} {c.days[i]}</small>
              <Fly size={74} />
              <span className="task"><span aria-hidden="true">{ICONS[i]}</span> {t}</span>
              <span className="who">☐ {c.tick}</span>
            </li>
          ))}
          <li className="win"><Fly size={74} lit /><strong>{c.done}</strong></li>
        </ol>
        <p className="gift">🎁 {c.gift}</p>
        <div className="prize">
          <span>{c.sign}: <i /></span>
          <small>www.thinkflies.com</small>
        </div>
      </article>
      <article className="sheet bedsheet">
        <h2>{c.bed}</h2>
        <p>{c.cut}</p>
        <div className="bed">
          <span className="g l">{c.glue}</span><span className="g r">{c.glue}</span>
          <div className="pillow" />
          <Fly size={90} />
          <strong>{c.hush}</strong>
          
          <div className="fold">{c.fold}</div>
          <div className="blanket">★　★　★<br />Thinkflies<br />★　★　★</div>
        </div>
        <p>{c.safe}</p>
      </article>
      <p className="noprint center"><PrintButton label={c.print} /></p>
    </div>
  );
}
