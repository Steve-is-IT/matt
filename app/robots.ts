import type { MetadataRoute } from 'next';
import { INDEXABLE, abs } from '../lib/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin/'] }, sitemap: abs('/sitemap.xml') };
}
