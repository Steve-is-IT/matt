// Copies the admin editor (Sveltia CMS, an npm dependency) into public/admin
// so the admin is served from this site, with no outside CDN.
import { cpSync, existsSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const pkg = dirname(dirname(createRequire(import.meta.url).resolve('@sveltia/cms')));
const from = join(pkg, 'dist');
const to = join(root, 'public/admin');
for (const old of ['sveltia-cms.js', 'chunks']) if (existsSync(join(to, old))) rmSync(join(to, old), { recursive: true });
cpSync(join(from, 'sveltia-cms.js'), join(to, 'sveltia-cms.js'));
cpSync(join(from, 'chunks'), join(to, 'chunks'), { recursive: true, filter: (p) => !p.endsWith('.map') });
console.log('admin: editor copied to public/admin');
