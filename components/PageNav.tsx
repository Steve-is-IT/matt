import { Brand, Nav } from './Nav';
import { MiniRidge } from './MiniRidge';

/** Top of every inner page: brand and menu only. The page's first section carries the H1 (only the home page has a hero). */
export function PageNav({ tone = 'cream' }: { tone?: 'dark' | 'cream' }) {
  return (
    <>
      <header className="hero__head pnav">
        <Brand />
        <Nav />
      </header>
      <MiniRidge tone={tone} />
    </>
  );
}
