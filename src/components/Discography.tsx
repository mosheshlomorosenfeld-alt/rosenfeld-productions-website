'use client';

import { useState } from 'react';
import { tracks } from '../data/catalog';
import { Role } from '../types';
import { useAudio } from './AudioProvider';

const filters: (Role | 'All')[] = ['All', 'Production', 'Songwriting', 'Vocals'];

export function Discography() {
  const [filter, setFilter] = useState<Role | 'All'>('All');
  const { index, playing, toggle } = useAudio();

  return (
    <section id="music" className="section" aria-labelledby="music-title">
      <div className="section-head">
        <h2 id="music-title" className="display-2">Recent records</h2>
        <div className="filters" role="group" aria-label="Filter by role">
          {filters.map((f) => (
            <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === 'All' ? 'Everything' : f}
            </button>
          ))}
        </div>
      </div>

      <ol className="tracklist">
        {tracks.map((t, i) => {
          const shown = filter === 'All' || t.roles.includes(filter);
          const active = i === index;
          return (
            <li key={t.id} className={`track ${active ? 'is-active' : ''}`} hidden={!shown}>
              <button
                className="track-play"
                onClick={() => toggle(i)}
                aria-label={active && playing ? `Pause ${t.title}` : `Play ${t.title}`}
              >
                <img src={t.artwork} alt="" loading="lazy" />
                <span className={`play-glyph ${active && playing ? 'is-playing' : ''}`} aria-hidden="true" />
              </button>
              <div className="track-name">
                <h3>{t.title}</h3>
                <p>{t.mood}</p>
              </div>
              <p className="track-roles">{t.roles.join(', ')}</p>
              <p className="track-year">{t.year}</p>
              <p className="track-len">{t.duration.replace(/^0/, '')}</p>
              <p className="track-links">
                <a href={t.links.spotify} target="_blank" rel="noreferrer">Spotify</a>
                <a href={t.links.apple} target="_blank" rel="noreferrer">Apple Music</a>
                <a href={t.links.amazon} target="_blank" rel="noreferrer">Amazon</a>
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
