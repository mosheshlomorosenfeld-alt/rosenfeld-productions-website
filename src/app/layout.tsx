import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/instrument-sans/wdth.css';
import './globals.css';
import { AudioProvider } from '../components/AudioProvider';
import { AudioPlayer } from '../components/AudioPlayer';

export const metadata: Metadata = {
  title: 'Rosenfeld Productions — Moshe Rosenfeld',
  description:
    'Music production, songwriting, vocals and event production by Moshe Rosenfeld, out of TABC Studio 1600 in New Jersey.',
  openGraph: {
    title: 'Rosenfeld Productions',
    description: 'Make sound move. Production, songwriting, vocals and events by Moshe Rosenfeld.',
  },
};

export const viewport: Viewport = { themeColor: '#141852' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AudioProvider>
          <a className="skip" href="#main">Skip to content</a>
          {children}
          <AudioPlayer />
        </AudioProvider>
      </body>
    </html>
  );
}
