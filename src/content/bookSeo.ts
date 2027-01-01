import { BOOK_DELIVERY, BOOK_DELIVERY_OUTSIDE, BOOK_PRICE } from '@/lib/site';
import type { Lang } from './types';

const bn = (n: number) => n.toLocaleString('bn-BD');

export const BOOK_SEO: Record<Lang, { heading: string; intro: string; skillsHeading: string; skills: string[]; faqHeading: string; faqs: [string, string][] }> = {
  bn: {
    heading: 'বাচ্চাদের অ্যাক্টিভিটি বই: ৩–৫ বছরের বুদ্ধির খেলা',
    intro: 'মৌ-এর মগজ খেলা একটা ছাপানো ব্রেইন গেম বই। বাচ্চা দেখে, ভাবে, আঁকে আর নিজে সমাধান করে — বাবা-মা পাশে বসে সঙ্গ দেন। মোবাইল থেকে একটু দূরে থাকার জন্য এটা ভালো একটা কাজ।',
    skillsHeading: 'বইটি দিয়ে বাচ্চা কী চর্চা করে',
    skills: ['মনোযোগ', 'যুক্তি ও ধাঁধা সমাধান', 'স্মৃতি', 'গোনা ও আকার চেনা', 'রং করা ও হাতের দক্ষতা'],
    faqHeading: 'বাবা-মায়ের সাধারণ প্রশ্ন',
    faqs: [
      ['বইটি কোন বয়সের জন্য?', '৩ থেকে ৫ বছরের বাচ্চাদের জন্য।'],
      ['বইয়ে কী কী আছে?', '৩৩ পৃষ্ঠায় গোলকধাঁধা, যুক্তির খেলা, গোনা আর রং করা।'],
      ['বইটির দাম কত?', 'বইয়ের দাম ' + bn(BOOK_PRICE) + ' টাকা। ডেলিভারি চার্জ ঢাকার ভেতরে ' + bn(BOOK_DELIVERY) + ' টাকা, ঢাকার বাইরে সারা বাংলাদেশে ' + bn(BOOK_DELIVERY_OUTSIDE) + ' টাকা।'],
      ['কীভাবে অর্ডার করব?', 'এই পাতার ফর্ম থেকে অর্ডার করুন। টাকা দেবেন বই হাতে পেয়ে (ক্যাশ অন ডেলিভারি)।'],
    ],
  },
  en: {
    heading: 'A kids activity book in Bangladesh for ages 3–5',
    intro: 'Looking for baby brain boosting activities or a brain development book for your little one? Brainy Bee is a printed brain booster book for ages 3–5. Your child looks, thinks, draws and solves on their own while you sit alongside — a good screen-free activity to share.',
    skillsHeading: 'What your child practises',
    skills: ['Focus', 'Logic puzzles and problem solving', 'Memory', 'Counting and shapes', 'Colouring and fine motor control'],
    faqHeading: 'Questions parents ask',
    faqs: [
      ['What age is the book for?', 'Children aged 3 to 5.'],
      ['What is inside?', '33 pages of mazes, logic games, counting and colouring.'],
      ['What is the price of the book?', 'BDT ' + BOOK_PRICE + '. Delivery is BDT ' + BOOK_DELIVERY + ' inside Dhaka and BDT ' + BOOK_DELIVERY_OUTSIDE + ' anywhere else in Bangladesh.'],
      ['How do I order?', 'Use the order form on this page and pay cash on delivery.'],
    ],
  },
};
