'use client';
import { useEffect, useRef } from 'react';
import { SITE } from '../lib/site';

/**
 * Lofty "Featured Listings" widget (Lofty CMS > Widgets > Generate Code), pasted
 * into Site settings. Loads only when scrolled near, so it never slows the page.
 */
export function IdxWidget({ title = 'Featured listings', eyebrow = 'FROM THE MLS' }: { title?: string; eyebrow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const code = SITE.idx.featuredWidget;
  useEffect(() => {
    const el = ref.current;
    if (!el || !code) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const tpl = document.createElement('template');
      tpl.innerHTML = code;
      // Scripts inserted with innerHTML don't run, so re-create them.
      tpl.content.querySelectorAll('script').forEach((old) => {
        const s = document.createElement('script');
        [...old.attributes].forEach((a) => s.setAttribute(a.name, a.value));
        s.text = old.text;
        old.replaceWith(s);
      });
      el.replaceChildren(tpl.content);
    }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, [code]);
  if (!code) return null;
  return (
    <section className="idxw" aria-labelledby="idxw-h">
      <span className="eyebrow eyebrow--brown">{eyebrow}</span>
      <h2 id="idxw-h">{title}</h2>
      <div ref={ref} className="idxw__frame" />
      <p className="idxw__disc">Listing information is provided through IDX and is deemed reliable but not guaranteed. Some or all listings may not belong to this firm.</p>
    </section>
  );
}
