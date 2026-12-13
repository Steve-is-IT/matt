import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { AlertSignup } from '../../components/AlertSignup';
import { POSTS, fmtDate } from '../../lib/posts';
import { asset } from '../../lib/asset';

export const metadata: Metadata = pageMeta({
  title: 'Mountain Living & Real Estate Blog | Murphy, NC',
  description: 'Articles from Matt Nicholson on buying, selling and living in the mountains around Murphy, NC, North Georgia and East Tennessee.',
  path: '/blog/',
});

export default function BlogPage() {
  const [lead, ...rest] = POSTS;
  return (
    <main>
      <JsonLd data={breadcrumbLd('Blog', '/blog/')} />
      <PageHero eyebrow="FROM MATT" title="Notes from the mountains" lede="Market updates, buying and selling advice, and the places worth the drive, from a broker who lives here." />
      <section className="sect blog" aria-label="Articles">
        {!lead && <p className="blog__empty">The first articles are on their way.</p>}
        {lead && (
          <Link href={`/blog/${lead.slug}/`} className="post post--lead">
            {lead.cover && <span className="post__img">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(lead.cover)} alt={lead.coverAlt} loading="lazy" decoding="async" /></span>}
            <span className="post__body">
              <span className="post__meta">{fmtDate(lead.date)} · {lead.minutes} MIN READ{lead.tags[0] ? ` · ${lead.tags[0].toUpperCase()}` : ''}</span>
              <strong>{lead.title}</strong>
              <span className="post__sum">{lead.summary}</span>
              <span className="post__more">Read the article →</span>
            </span>
          </Link>
        )}
        {rest.length > 0 && (
          <div className="blog__grid">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="post">
                {p.cover && <span className="post__img">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(p.cover)} alt={p.coverAlt} loading="lazy" decoding="async" /></span>}
                <span className="post__body">
                  <span className="post__meta">{fmtDate(p.date)} · {p.minutes} MIN READ</span>
                  <strong>{p.title}</strong>
                  <span className="post__sum">{p.summary}</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <AlertSignup source="website-blog-alerts" />
    </main>
  );
}
