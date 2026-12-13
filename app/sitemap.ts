import type { MetadataRoute } from 'next';
import { abs } from '../lib/seo';

export const dynamic = 'force-static';

const PAGES: [string, number][] = [['/', 1], ['/buy/', 0.9], ['/sell/', 0.9], ['/things-to-do/', 0.8], ['/compare/', 0.7], ['/second-homes/', 0.7], ['/about/', 0.7], ['/contact/', 0.7], ['/privacy/', 0.2]];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.map(([path, priority]) => ({ url: abs(path), lastModified: now, changeFrequency: path === '/buy/' || path === '/' ? 'weekly' : 'monthly', priority }));
}
