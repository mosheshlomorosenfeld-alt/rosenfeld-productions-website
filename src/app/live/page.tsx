import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '../../components/PageHeader';

export const metadata: Metadata = { title: 'Live — Moshe Rosenfeld' };

// Replace these rows with real shows. Remove them all to show the "no dates" message.
const shows: { date: string; venue: string; city: string; tickets?: string }[] = [
  { date: 'Date', venue: 'Venue name', city: 'City, State', tickets: '#' },
  { date: 'Date', venue: 'Venue name', city: 'City, State', tickets: '#' },
  { date: 'Date', venue: 'Venue name', city: 'City, State' },
];

export default function LivePage() {
  return (
    <div className="page">
      <PageHeader title="Live" intro="Concerts, community events and simchas." />
      <section className="page-block" aria-labelledby="dates-title">
        <h2 id="dates-title" className="title-3">Upcoming shows</h2>
        {shows.length ? (
          <table className="shows is-placeholder">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Venue</th>
                <th scope="col">City</th>
                <th scope="col"><span className="sr-only">Tickets</span></th>
              </tr>
            </thead>
            <tbody>
              {shows.map((s, i) => (
                <tr key={i}>
                  <td>{s.date}</td>
                  <td>{s.venue}</td>
                  <td>{s.city}</td>
                  <td>
                    {s.tickets ? (
                      <a className="btn btn-red btn-small" href={s.tickets}>
                        Tickets
                      </a>
                    ) : (
                      <span className="shows-free">Free entry</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="dates-empty">No public dates announced yet. Follow on Instagram to hear first.</p>
        )}
      </section>
      <section className="page-block book-band" aria-labelledby="book-title">
        <h2 id="book-title" className="title-3">Book Moshe for your event</h2>
        <p>
          Concerts, weddings, bar mitzvahs and community events, with full music production from Rosenfeld
          Productions.
        </p>
        <Link href="/contact/" className="btn btn-red">
          Ask about a date
        </Link>
      </section>
    </div>
  );
}
