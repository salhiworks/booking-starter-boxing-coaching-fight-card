import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, groupOf, groups, priceTerms, splitDescription } from '../lib/services';
import { faceFor } from '../lib/sorts';
import { Cut } from './Cut';
import { Line } from './Line';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The site's own printer's fist. Not one of the owner's pictures: it belongs to the layout, like a rule. */
const FIST = { src: '/photos/hand-900.webp', alt: '', width: 900, height: 394 };

function Terms({ service, locale }: { service: Service; locale: string }) {
  const price = priceTerms(service, locale);
  return (
    <p className="terms">
      <span className="terms__minutes" aria-hidden="true">
        {service.durationMinutes} min
      </span>
      <span className="sr-only">{durationSpoken(service.durationMinutes)}, </span>
      <span className="terms__price">
        {price.kind === 'from' && <small>from </small>}
        {price.amount}
      </span>
    </p>
  );
}

/** The fight bill: the main event across the whole sheet, the undercard under it, every line justified like wood type. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const sections = services.status === 'ready' ? groups(services.data) : [];
  const main = sections.flatMap((g) => g.services).find((s) => groupOf(s) === 'main') ?? null;
  const cards = sections.map((g) => ({ ...g, services: g.services.filter((s) => s !== main) })).filter((g) => g.services.length > 0);
  const book = (s: Service) => (
    <a className="bout__book" href="#book" onClick={bookLink(onBook, s.id)}>
      Book<span className="sr-only"> {s.name}</span>
    </a>
  );
  const about = (s: Service) => {
    const { lead, goodFor } = splitDescription(s.description);
    return (
      <div className="bout__about">
        {lead && <p>{lead}</p>}
        {goodFor && <p className="bout__for">For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</p>}
      </div>
    );
  };

  return (
    <section id="services" className="bill" aria-labelledby="services-title">
      <div className="bill__head">
        <h2 id="services-title">{values['services.title']}</h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the bill just now.</p>
        </Notice>
      )}

      {main && (
        <article className="main-event">
          <Cut className="main-event__hand" image={FIST} sizes="(max-width: 899px) 60vw, 34vw" />
          <div className="main-event__name">
            <p className="main-event__label">Main event</p>
            <h3>
              <Line text={main.name} face={faceFor(main.name, 3)} className="inked" />
            </h3>
          </div>
          <div className="main-event__terms">
            {about(main)}
            <Terms service={main} locale={locale} />
            {book(main)}
          </div>
        </article>
      )}

      {cards.map((g) => (
        <div key={g.id} className="undercard">
          {g.label && <p className="undercard__label">{g.label}</p>}
          <ul role="list">
            {g.services.map((s) => (
              <li key={s.id} className="bout">
                <h3>
                  <Line text={s.name} face={faceFor(s.name, 5)} />
                </h3>
                {about(s)}
                <Terms service={s} locale={locale} />
                {book(s)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
