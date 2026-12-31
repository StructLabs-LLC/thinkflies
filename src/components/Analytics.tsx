'use client';
import { useEffect } from 'react';

// Google Analytics measurement ID (G-XXXXXXXXXX). Nothing loads while it is empty.
const GA_ID = 'G-S1HNV8K8NB';

// Website only, live domain only, with Google's advertising signals switched off.
export function Analytics() {
  useEffect(() => {
    if (!GA_ID || !/(^|\.)thinkflies\.com$/.test(location.hostname)) return;
    const w = window as unknown as { dataLayer?: unknown[] };
    const layer = (w.dataLayer = w.dataLayer || []);
    // gtag.js reads the arguments object itself, not an array
    function gtag(..._: unknown[]) { layer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }, []);
  return null;
}
