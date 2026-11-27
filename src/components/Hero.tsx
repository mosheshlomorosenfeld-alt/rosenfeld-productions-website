'use client';

import { useEffect, useRef } from 'react';
import { useAudio } from './AudioProvider';
import { tracks } from '../data/catalog';

const LINES = ['Make', 'sound', 'move.'];
const REST = { wdth: 72, wght: 760 };
const PEAK = { wdth: 150, wght: 900 };
const START = { wdth: 50, wght: 160 };

export function Hero() {
  const { playing, toggle, index, level } = useAudio();
  const letters = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const els = letters.current.filter(Boolean);
    const n = els.length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = (el: HTMLSpanElement, wdth: number, wght: number) => {
      el.style.fontVariationSettings = `'wdth' ${wdth.toFixed(1)}, 'wght' ${wght.toFixed(0)}`;
    };
    if (reduce) {
      els.forEach((el) => set(el, REST.wdth, REST.wght));
      return;
    }
    const born = performance.now();
    let raf = 0;
    const ease = (x: number) => 1 - Math.pow(1 - x, 4);
    const frame = (now: number) => {
      els.forEach((el, k) => {
        const intro = ease(Math.min(1, Math.max(0, (now - born - k * 45) / 900)));
        const e = level(k, n);
        const wdth = START.wdth + (REST.wdth - START.wdth) * intro + (PEAK.wdth - REST.wdth) * e;
        const wght = START.wght + (REST.wght - START.wght) * intro + (PEAK.wght - REST.wght) * e;
        set(el, wdth, wght);
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [level]);

  let k = 0;
  const current = tracks[index];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-type" aria-label="Make sound move.">
        {LINES.map((line) => (
          <span className="hero-line" key={line} aria-hidden="true">
            {line.split('').map((ch) => {
              const i = k++;
              return (
                <span
                  key={i}
                  ref={(el) => {
                    if (el) letters.current[i] = el;
                  }}
                  className="hero-letter"
                >
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <div className="hero-foot">
        <p className="hero-intro">
          Moshe Rosenfeld writes, sings and produces pop with electronic energy. Rosenfeld Productions
          brings that to your record, your session or your event, out of TABC Studio 1600 in New Jersey.
        </p>
        <div className="hero-actions">
          <button className="btn btn-amber" onClick={() => toggle()} aria-pressed={playing}>
            <span className={`play-glyph ${playing ? 'is-playing' : ''}`} aria-hidden="true" />
            {playing ? `Pause ${current.title}` : `Play ${current.title}`}
          </button>
          <a className="btn btn-line" href="#contact">
            Book a session
          </a>
        </div>
      </div>
    </section>
  );
}
