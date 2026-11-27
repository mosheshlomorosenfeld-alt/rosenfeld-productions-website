export function Footer() {
  return (
    <footer className="footer">
      <p className="footer-mark">Rosenfeld Productions</p>
      <nav className="footer-links" aria-label="Social">
        <a href="https://www.instagram.com/moshe_rosenfeld19/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="https://www.tiktok.com/@moshe_rosenfeld19" target="_blank" rel="noreferrer">
          TikTok
        </a>
        <a href="mailto:mosheybc11@gmail.com">Email</a>
      </nav>
      <p className="footer-legal">© {new Date().getFullYear()} Rosenfeld Productions</p>
    </footer>
  );
}
