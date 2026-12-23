import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Line } from './Line';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The place line at the foot of the bill: the door, the address and the week's hours. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {values['visit.photo'] && <Photo className="plate visit__door" image={values['visit.photo']} sizes="(max-width: 899px) 100vw, 42vw" />}
      <div className="visit__title">
        <h2 id="visit-title">
          <Line text={values['visit.title']} className="inked" />
        </h2>
      </div>
      <div className="visit__contact">
        <Contact business={business} />
      </div>
      <div className="visit__hours">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
        {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
      </div>
    </section>
  );
}
