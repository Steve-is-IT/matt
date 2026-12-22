import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, breadcrumbLd, JsonLd, abs } from '../../../lib/seo';
import { PageHero } from '../../../components/PageHero';
import { CtaBand } from '../../../components/Blocks';
import { POSTS, fmtDate } from '../../../lib/posts';
import { asset } from '../../../lib/asset';

// Static export needs at least one page here; "none" stands in while there are no articles.
export function generateStaticParams() {
  return POSTS.length ? POSTS.map((p) => ({ slug: p.slug })) : [{ slug: 'none' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return { title: 'Blog', robots: { index: false } };
  const m = pageMeta({ title: p.title, description: p.summary, path: `/blog/${p.slug}/` });
  return p.cover ? { ...m, openGraph: { ...m.openGraph, type: 'article', images: [abs(asset(p.cover))] } } : m;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = POSTS.findIndex((x) => x.slug === slug);
  const p = POSTS[i];
  if (!p) {
    return (
      <main>
        <PageHero eyebrow="BLOG" title="No article here yet" lede="Head back to the blog for the latest." />
        <p className="prose"><Link href="/blog/">All articles →</Link></p>
      </main>
    );
  }
  const next = POSTS[i + 1];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.summary,
    datePublished: p.date,
    author: { '@type': 'Person', name: 'Matt Nicholson' },
    mainEntityOfPage: abs(`/blog/${p.slug}/`),
    ...(p.cover ? { image: abs(asset(p.cover)) } : {}),
  };
  return (
    <main>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd(p.title, `/blog/${p.slug}/`)} />
      <PageHero eyebrow={`${fmtDate(p.date).toUpperCase()} · ${p.minutes} MIN READ`} title={p.title} lede={p.summary} />
      <article className="article">
        {p.cover && <figure className="article__cover">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(p.cover)} alt={p.coverAlt} decoding="async" /></figure>}
        <div className="article__body" dangerouslySetInnerHTML={{ __html: p.html }} />
        <footer className="article__foot">
          {p.tags.length > 0 && <span className="article__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</span>}
          <span>Matt Nicholson, The Poltrock Team at RE/MAX Mountain Properties</span>
          <span className="article__nav">
            <Link href="/blog/">← All articles</Link>
            {next && <Link href={`/blog/${next.slug}/`}>Next: {next.title} →</Link>}
          </span>
        </footer>
      </article>
      <CtaBand title="Questions about buying or selling here?" text="Call, text or send a message." primary={['Send Matt a message', '/contact/']} secondary={['Buy mountain homes & land', '/buy/']} />
    </main>
  );
}
