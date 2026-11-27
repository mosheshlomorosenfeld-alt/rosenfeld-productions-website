import Link from 'next/link';
import { site } from '../data/site';
import { pages } from './SiteHeader';

export function Footer() {
  const social = [
    ['Instagram', site.instagram],
    ['TikTok', site.tiktok],
    ['YouTube', site.youtube],
    ['WhatsApp channel', site.whatsapp],
  ].filter(([, url]) => url);
  return (
    <footer className="footer">
      <p className="footer-name">{site.artist}</p>
      <nav className="footer-links" aria-label="Pages">
        {pages.map((p) => (
          <Link key={p.href} href={p.href}>
            {p.label}
          </Link>
        ))}
        <Link href="/contact/">Contact</Link>
      </nav>
      <nav className="footer-links footer-social" aria-label="Follow">
        {social.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        ))}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </nav>
      <p className="footer-legal">
        © {new Date().getFullYear()} {site.label}
      </p>
    </footer>
  );
}
