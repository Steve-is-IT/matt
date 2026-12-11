/** Prefix a site-relative path (e.g. an uploaded photo, /uploads/x.jpg) with the deploy base path. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export function asset(src: string) {
  if (!src || /^(https?:|data:|blob:)/.test(src) || !src.startsWith('/')) return src;
  return src.startsWith(BASE_PATH + '/') && BASE_PATH ? src : BASE_PATH + src;
}
