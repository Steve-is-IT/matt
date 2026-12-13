import posts from './generated/posts.json';

export type Post = { slug: string; title: string; date: string; summary: string; cover?: string; coverAlt: string; tags: string[]; minutes: number; html: string };
/** Published articles, newest first (drafts are left out at build time). */
export const POSTS = posts as Post[];
export const fmtDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
