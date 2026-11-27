'use client';

import { FormEvent, useState } from 'react';

const INBOX = 'mosheybc11@gmail.com';
const KINDS = [
  'Studio session',
  'Full production',
  'Songwriting',
  'Feature vocals',
  'Sync licensing',
  'Concert or event',
  'Wedding or bar mitzvah',
  'Something else',
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (k: string) => String(form.get(k) || '').trim();
    const kind = get('kind');
    const subject = `${kind}: ${get('project') || 'new inquiry'}`;
    const header = [`Name: ${get('name')}`, `Email: ${get('email')}`, `Looking for: ${kind}`];
    if (get('when')) header.push(`Timing: ${get('when')}`);
    const body = `${header.join('\n')}\n\n${get('message')}`;
    window.location.href = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-side">
        <h2 id="contact-title" className="display-2">
          Tell me what you’re making
        </h2>
        <p className="lede">
          A song idea, a half-finished session, a feature, a show or a simcha. Say where it is now and where you
          want it to go, and I’ll reply with next steps and dates.
        </p>
        <dl className="contact-direct">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${INBOX}`}>{INBOX}</a>
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href="https://www.instagram.com/moshe_rosenfeld19/" target="_blank" rel="noreferrer">
                @moshe_rosenfeld19
              </a>
            </dd>
          </div>
          <div>
            <dt>TikTok</dt>
            <dd>
              <a href="https://www.tiktok.com/@moshe_rosenfeld19" target="_blank" rel="noreferrer">
                @moshe_rosenfeld19
              </a>
            </dd>
          </div>
          <div>
            <dt>Studio</dt>
            <dd>TABC Studio 1600, New Jersey. Remote sessions welcome.</dd>
          </div>
        </dl>
      </div>

      <form className="form" onSubmit={submit}>
        <label className="field">
          <span>Your name</span>
          <input required name="name" autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <fieldset className="field field-wide kinds">
          <legend>What do you need?</legend>
          <div className="kind-grid">
            {KINDS.map((k, i) => (
              <label key={k} className="kind">
                <input type="radio" name="kind" value={k} defaultChecked={i === 0} required />
                <span>{k}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="field">
          <span>Project name</span>
          <input name="project" placeholder="Working title, artist or event" />
        </label>
        <label className="field">
          <span>Timing</span>
          <input name="when" placeholder="Release date, event date or “flexible”" />
        </label>
        <label className="field field-wide">
          <span>Tell me about it</span>
          <textarea
            required
            name="message"
            rows={6}
            placeholder="Links to demos, references you love, budget, anything that helps"
          />
        </label>
        <div className="form-foot field-wide">
          <button type="submit" className="btn btn-amber">
            Send inquiry
          </button>
          <p className="form-note" aria-live="polite">
            {sent
              ? 'Your email app should open with the inquiry filled in. If it doesn’t, write to ' + INBOX + '.'
              : 'Sending opens your email app with everything filled in.'}
          </p>
        </div>
      </form>
    </section>
  );
}
