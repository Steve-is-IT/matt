'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '../lib/nav';


export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Matt Nicholson, RE/MAX Mountain Properties, home">
      <span className="brand__name">Matt Nicholson</span>
      <span className="brand__rule" aria-hidden="true" />
      <span className="brand__firm">RE/MAX Mountain Properties</span>
      <span className="brand__team">THE POLTROCK TEAM</span>
    </Link>
  );
}

export function Nav() {
  const [menu, setMenu] = useState(false);
  const path = usePathname() ?? '/';
  const on = (href: string) => path === href || path === href.replace(/\/$/, '') || (href !== '/' && path.startsWith(href));
  return (
    <>
      <button className="menu-btn" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu((m) => !m)}>
        {menu ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={`nav ${menu ? 'nav--open' : ''}`} aria-label="Main">
        {NAV.map(([label, href]) => (
          <Link key={label} href={href} aria-current={on(href) ? 'page' : undefined} onClick={() => setMenu(false)}>
            {label}
          </Link>
        ))}
        <Link className="nav__cta" href="/contact/" onClick={() => setMenu(false)}>
          Contact Matt
        </Link>
      </nav>
    </>
  );
}
