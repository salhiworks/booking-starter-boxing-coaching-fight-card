import type { ReactNode } from 'react';
import type { SiteValues } from '../lib/content';
import { faceFor } from '../lib/sorts';
import { Cut } from './Cut';
import { Line } from './Line';

interface ThingsProps {
  id: string;
  title: string;
  things: readonly { title: string }[];
  children?: ReactNode;
}

const Things = ({ id, title, things, children }: ThingsProps) => (
  <div className={`things things--${id}`}>
    <h3>{title}</h3>
    <ul role="list">
      {things.map((t, i) => (
        <li key={i}>
          <Line text={t.title} face={faceFor(t.title, 2.2)} />
        </li>
      ))}
    </ul>
    {children}
  </div>
);

/** What to bring on the left, what is there on the right, and a pair of gloves on a nail between them. */
export function Kit({ values }: { values: SiteValues }) {
  return (
    <section id="kit" className="kit" aria-labelledby="kit-title">
      <h2 id="kit-title" className="sr-only">
        What to bring
      </h2>
      <Things id="bring" title={values['kit.bringTitle']} things={values['kit.bring']} />
      <Cut className="kit__gloves" image={values['kit.photo']} sizes="(max-width: 899px) 70vw, 34vw" />
      <Things id="here" title={values['kit.hereTitle']} things={values['kit.here']}>
        {values['kit.note'] && <p className="kit__note">{values['kit.note']}</p>}
      </Things>
    </section>
  );
}
