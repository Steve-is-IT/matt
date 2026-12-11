/** @type {import('next').NextConfig} */

// GitHub Pages serves a project site at /<repo>/ until a custom domain is set.
// The deploy workflow passes the right base path (empty once a custom domain is on).
const basePath = process.env.PAGES_BASE_PATH || '';

const nextConfig = {
  // Static export: no server routes. Forms post to SITE.leadEndpoint and
  // listings come from SITE.idx.feedUrl (see lib/site.ts), both external.
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  // Lets content paths like /uploads/photo.jpg work under the GitHub Pages base path.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default nextConfig;
