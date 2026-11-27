import { Hero } from '../components/Hero';
import { Discography } from '../components/Discography';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';
import { site } from '../data/site';

const services = [
  ['Production', 'Pop and electronic records with live instruments and detailed arrangements.'],
  ['Songwriting', 'Hooks, toplines and lyrics written with you.'],
  ['Vocals', 'Coaching, comping, editing and vocal production.'],
  ['Artist development', 'From the first voice memo to a finished identity.'],
  ['Events', 'Music and sound for concerts, weddings and bar mitzvahs.'],
];

function Ext({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <a href="#music" className="announce">
        <span>Mind Games is out now.</span> <u>Listen</u>
      </a>

      <header className="nav">
        <nav aria-label="Sections" className="nav-left">
          <a href="#music">Music</a>
          <a href="#merch">Merch</a>
          <a href="#live">Live</a>
          <a href="#studio">Work with me</a>
        </nav>
        <a href="#top" className="nav-name">
          {site.artist}
        </a>
        <nav aria-label="Social" className="nav-right">
          <Ext href={site.instagram}>Instagram</Ext>
          <Ext href={site.tiktok}>TikTok</Ext>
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

        <section id="merch" className="merch" aria-labelledby="merch-title">
          <div className="merch-inner">
            <h2 id="merch-title" className="title-1">
              Wear the music
            </h2>
            <div className="merch-side">
              <p>Tees, hoodies and more from the official Moshe Rosenfeld merch line.</p>
              {site.merch ? (
                <Ext href={site.merch} className="btn btn-navy">
                  Shop merch
                </Ext>
              ) : (
                <Ext href={site.instagram} className="btn btn-navy">
                  Get drop alerts on Instagram
                </Ext>
              )}
            </div>
          </div>
        </section>

        <section id="live" className="section" aria-labelledby="live-title">
          <h2 id="live-title" className="title-2">
            Live
          </h2>
          <div className="dates">
            <p className="dates-empty">No public dates announced yet. Follow on Instagram to hear first.</p>
            <div className="dates-book">
              <p>
                <strong>Book Moshe for your event.</strong> Concerts, weddings, bar mitzvahs and community events,
                with full music production from Rosenfeld Productions.
              </p>
              <a href="#contact" className="btn btn-navy">
                Ask about a date
              </a>
            </div>
          </div>
        </section>

        <section className="join" aria-labelledby="join-title">
          <div className="join-inner">
            <h2 id="join-title" className="title-1">
              Hear it first
            </h2>
            <p>New songs, studio clips and behind-the-scenes, before anywhere else.</p>
            <div className="join-actions">
              {site.whatsapp && (
                <Ext href={site.whatsapp} className="btn btn-butter">
                  Join the WhatsApp channel
                </Ext>
              )}
              <Ext href={site.instagram} className={`btn ${site.whatsapp ? 'btn-line' : 'btn-butter'}`}>
                Follow @moshe_rosenfeld19
              </Ext>
              <Ext href={site.tiktok} className="btn btn-line">
                TikTok
              </Ext>
            </div>
          </div>
        </section>

        <section id="studio" className="section studio" aria-labelledby="studio-title">
          <div className="studio-copy">
            <h2 id="studio-title" className="title-2">
              Work with me
            </h2>
            <p className="lede">
              I write, sing and produce modern Jewish pop, EDM and rave records out of TABC Studio 1600 in New
              Jersey. Through Rosenfeld Productions, I help other artists and events sound like that too, in the
              room or remotely.
            </p>
            <a href="#contact" className="btn btn-navy">
              Start a project
            </a>
          </div>
          <dl className="services">
            {services.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
