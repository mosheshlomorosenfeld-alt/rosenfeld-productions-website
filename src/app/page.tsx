import { Hero } from '../components/Hero';
import { Discography } from '../components/Discography';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';

const services = [
  {
    name: 'Production',
    text: 'Modern pop and electronic records with live instruments and detailed arrangements, built to still feel alive on the fiftieth listen.',
  },
  {
    name: 'Songwriting',
    text: 'Hooks, toplines and lyrics written with you until the song has something real to say.',
  },
  {
    name: 'Vocals',
    text: 'Performance coaching, comping, editing and vocal production that keeps the character in the voice.',
  },
  {
    name: 'Artist development',
    text: 'From the first voice memo to a finished identity, with records built around the artist rather than a template.',
  },
  {
    name: 'Live and events',
    text: 'Music and sound production for concerts, weddings and bar mitzvahs, planned like a release so the night lands.',
  },
];

const process = [
  { step: 'Discover', text: 'What the song is about and who it’s for.' },
  { step: 'Write', text: 'Melody, hook and lyric until it sings on its own.' },
  { step: 'Build', text: 'Arrangement, drums, synths and sound design.' },
  { step: 'Record', text: 'Vocals and live parts, comped and tuned.' },
  { step: 'Refine', text: 'Edits, balance and the last ten percent.' },
  { step: 'Release', text: 'Masters, visuals and the rollout plan.' },
];

const photos = [
  'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=80',
];

export default function Page() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav-mark">
          Rosenfeld Productions
        </a>
        <nav aria-label="Sections" className="nav-links">
          <a href="#music">Music</a>
          <a href="#services">Services</a>
          <a href="#studio">Studio</a>
          <a href="#contact" className="nav-cta">
            Contact
          </a>
        </nav>
      </header>

      <main id="main">
        <div id="top">
          <Hero />
        </div>

        <Discography />

        <section className="paper" aria-labelledby="about-title">
          <div className="paper-inner">
            <h2 id="about-title" className="display-2">
              Pop instinct, electronic energy
            </h2>
            <div className="paper-body">
              <p className="lede">
                Moshe Rosenfeld is a singer, songwriter and producer making emotionally direct music: modern Jewish
                EDM, pop and rave records meant to live beyond the first listen. Twenty-plus releases and projects
                in, the approach hasn’t changed. Protect what makes an artist different, then make it hit harder.
              </p>
              <dl className="pillars">
                <div>
                  <dt>Digital detail</dt>
                  <dd>Logic Pro workflows, synthesis, programmed drums and modern vocal editing.</dd>
                </div>
                <div>
                  <dt>Human performance</dt>
                  <dd>Vocals, piano, guitar and arrangements that keep the imperfections worth hearing.</dd>
                </div>
                <div>
                  <dt>Release thinking</dt>
                  <dd>Every record planned as a song, a visual, a live moment and a story.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="services" className="section" aria-labelledby="services-title">
          <div className="section-head">
            <h2 id="services-title" className="display-2">
              What we can make together
            </h2>
            <p className="section-note">One collaborator for a single part, or a full production partner.</p>
          </div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section arrangement" aria-labelledby="process-title">
          <h2 id="process-title" className="display-2">
            How a record gets made
          </h2>
          <ol className="ruler">
            {process.map((p, i) => (
              <li key={p.step} style={{ ['--i' as string]: i }}>
                <span className="ruler-bar" aria-hidden="true">
                  {i * 8 + 1}
                </span>
                <span className="ruler-clip">
                  <strong>{p.step}</strong>
                  <span>{p.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="studio" className="section studio" aria-labelledby="studio-title">
          <div className="studio-copy">
            <h2 id="studio-title" className="display-2">
              TABC Studio 1600
            </h2>
            <p className="lede">
              Sessions run in New Jersey or remotely. Follow along for new music, studio clips and performances.
            </p>
            <p className="studio-handles">
              <a href="https://www.instagram.com/moshe_rosenfeld19/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="https://www.tiktok.com/@moshe_rosenfeld19" target="_blank" rel="noreferrer">
                TikTok
              </a>
            </p>
          </div>
          <div className="studio-photos">
            {photos.map((src, i) => (
              <img key={src} src={src} alt={`Studio photo ${i + 1}`} loading="lazy" />
            ))}
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
