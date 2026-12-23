import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The imprint: the small line at the foot of a poster that says who printed it. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="imprint">
      <p className="imprint__name">{values['brand.wordmark']}</p>
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              Book
            </a>
          </li>
        </ul>
      </nav>
      <div className="imprint__small">
        {values['footer.tagline'] && <p>{values['footer.tagline']}</p>}
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
