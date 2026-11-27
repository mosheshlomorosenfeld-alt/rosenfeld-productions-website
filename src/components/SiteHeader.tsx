import Link from 'next/link';
import { site } from '../data/site';

export const pages = [
  { href: '/music/', label: 'Music' },
  { href: '/videos/', label: 'Videos' },
  { href: '/live/', label: 'Live' },
  { href: '/merch/', label: 'Merch' },
  { href: '/about/', label: 'About' },
  { href: '/press/', label: 'Press' },
];

export function SiteHeader() {
  return (
    <>
      <Link href="/music/" className="announce">
        <span>Mind Games is out now.</span> <u>Listen</u>
      </Link>
      <header className="nav">
        <nav aria-label="Pages" className="nav-left">
          {pages.slice(0, 3).map((p) => (
            <Link key={p.href} href={p.href}>
              {p.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="nav-name">
          {site.artist}
        </Link>
        <nav aria-label="More pages" className="nav-right">
          {pages.slice(3).map((p) => (
            <Link key={p.href} href={p.href}>
              {p.label}
            </Link>
          ))}
          <Link href="/contact/" className="nav-cta">
            Contact
          </Link>
        </nav>
        <details className="nav-menu">
          <summary>Menu</summary>
          <nav aria-label="Menu">
            {pages.map((p) => (
              <Link key={p.href} href={p.href}>
                {p.label}
              </Link>
            ))}
            <Link href="/contact/">Contact</Link>
          </nav>
        </details>
      </header>
    </>
  );
}
