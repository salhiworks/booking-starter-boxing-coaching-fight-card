import type { CSSProperties } from 'react';
import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, groupOf, ordered, priceLabel } from '../lib/services';
import { compose, openLine, setWidth, wordsOf } from '../lib/sorts';
import type { Word } from '../lib/sorts';
import { useNextTime } from '../lib/useNextTime';
import { Cut } from './Cut';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const em = (width: number) => ({ '--em': width.toFixed(3) }) as CSSProperties;
/** Without the white the first and last letters carry at their sides: the line meets the rule. */
const lengthOf = (words: readonly Word[]) => (words.length ? setWidth(words.map((w) => w.text).join(' '), 'gothic') - 0.05 : 0);
const print = (words: readonly Word[]) =>
  words.map((w, i) => (
    <span key={i} className={w.second ? 'second' : undefined}>
      {i > 0 && ' '}
      {w.text}
    </span>
  ));

/**
 * The poster. Wide sheets open each line of the headline around the picture; a handbill (below 900 px) sets every line
 * full width and stands the picture between the two corners. The date line is the engine's next free time.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const first = list.find((s) => groupOf(s) === 'main') ?? list[0] ?? null;
  const next = useNextTime(business, first);
  // Every line gets the height that makes it exactly as long as the others, so the opening for the picture is one straight slot.
  const lines = compose(wordsOf(values['hero.title'])).map((line) => {
    const [left, right] = openLine(line);
    return { left, right, em: lengthOf(line), open: lengthOf(left) + lengthOf(right) };
  });
  const shares = lines.reduce((sum, l) => sum + 1 / l.open, 0);
  const [red, blue] = [values['hero.red'].trim(), values['hero.blue'].trim()];

  return (
    <section id="top" className="poster" style={{ '--lines': lines.length } as CSSProperties} aria-labelledby="hero-title">
      <div className="poster__top">
        <p className="poster__intro">{values['hero.intro']}</p>
        <p className="poster__date" aria-live="off">
          {next ? (
            <>
              <span className="poster__date-label">Next free session</span>{' '}
              <span className="poster__date-day">
                {formatDate(next.date, locale, { weekday: 'short', month: 'short', day: 'numeric' })}, {formatClockTime(next.slot.time, locale)}
              </span>
            </>
          ) : (
            business?.contact.address && (
              <>
                <span className="poster__date-label">Where</span> <span className="poster__date-day">{business.contact.address.split(',')[0]}</span>
              </>
            )
          )}
        </p>
      </div>

      <div className="poster__field">
        <h1 id="hero-title" className="headline">
          {lines.map((line, i) => (
            <span key={i} className="headline__line" style={{ '--em': line.em.toFixed(3), '--em-open': line.open.toFixed(3), '--share': (1 / line.open / shares).toFixed(4) } as CSSProperties}>
              {i > 0 && ' '}
              <span className="headline__part">{print(line.left)}</span>
              {line.right.length > 0 && ' '}
              {line.right.length > 0 && <span className="headline__part">{print(line.right)}</span>}
            </span>
          ))}
        </h1>
        <Cut
          className="poster__cut"
          image={values['hero.photo']}
          priority
          sizes="(max-width: 899px) 88vw, 36vw"
        />
        {red && blue && (
          <p className="match" style={em(setWidth(`${red} vs. ${blue}`, 'slab') + 0.6)}>
            <span className="match__red">
              {red.split(/\s+/).map((w, i) => (
                <span key={i} style={em(setWidth(w, 'slab'))}>
                  {i > 0 && ' '}
                  {w}
                </span>
              ))}
            </span>{' '}
            <span className="match__vs">vs.</span>{' '}
            <span className="match__blue">
              {blue.split(/\s+/).map((w, i) => (
                <span key={i} style={em(setWidth(w, 'slab'))}>
                  {i > 0 && ' '}
                  {w}
                </span>
              ))}
            </span>
          </p>
        )}
      </div>

      <a className="strip" href="#book" onClick={bookLink(onBook, first?.id)}>
        <span className="strip__cta">{values['hero.cta']}</span>
        {first && (
          <span className="strip__terms">
            <span aria-hidden="true">{first.durationMinutes} min</span>
            <span className="sr-only">, {durationSpoken(first.durationMinutes)}, </span>
            <span>{priceLabel(first, locale)}</span>
          </span>
        )}
      </a>
    </section>
  );
}
