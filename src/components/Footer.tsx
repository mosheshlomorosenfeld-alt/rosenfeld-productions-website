import { site } from '../data/site';

export function Footer() {
  const links = [
    ['Instagram', site.instagram],
    ['TikTok', site.tiktok],
    ['YouTube', site.youtube],
    ['WhatsApp channel', site.whatsapp],
    ['Merch', site.merch],
  ].filter(([, url]) => url);
  return (
    <footer className="footer">
      <p className="footer-name">{site.artist}</p>
      <nav className="footer-links" aria-label="Follow">
        {links.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        ))}
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>
      <p className="footer-legal">
        © {new Date().getFullYear()} {site.label}
      </p>
    </footer>
  );
}
