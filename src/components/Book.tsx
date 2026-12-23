import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { WORDS } from '../content/words';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { groupOf, ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The ticket. #book: every Book button lands here while online booking is off, so the id, #book-title and
 * <BookingFallback> stay. The stub carries the next time that is really free.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const last = b ? lastStep(b.policies.autoConfirm) : null;
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const first = list.find((s) => groupOf(s) === 'main') ?? list[0] ?? null;
  const next = useNextTime(b, first);
  return (
    <section id="book" className="admission" aria-labelledby="book-title">
      <div className="ticket">
        <div className="ticket__main">
          <h2 id="book-title">{values['book.title']}</h2>
          {ready ? (
            <>
              {values['book.intro'] && <p className="ticket__intro">{values['book.intro']}</p>}
              <a className="ticket__book" href="#book" onClick={bookLink(onBook)}>
                Book {WORDS.aBooking}
              </a>
              {last && <p className="ticket__last">{last.text}</p>}
            </>
          ) : (
            <BookingFallback business={business} services={services} onRetry={onRetry} />
          )}
        </div>
        <div className="ticket__stub">
          <p className="ticket__admit">Admit one</p>
          {ready && b && first && next && (
            <p className="ticket__next">
              <span>{first.name}, next free</span>
              <strong>
                {formatDate(next.date, b.locale, { weekday: 'short', month: 'short', day: 'numeric' })}
                <br />
                {formatClockTime(next.slot.time, b.locale)}
              </strong>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
