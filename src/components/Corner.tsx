import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** What the coach does: one large dark picture with the heading in its dark half, then the four jobs beside two close-ups. */
export function Corner({ values }: { values: SiteValues }) {
  const [wide, wraps, rope] = [values['corner.photo'], values['corner.wraps'], values['corner.rope']];
  return (
    <section id="corner" className="corner" aria-labelledby="corner-title">
      <div className="corner__top">
        {wide && <Photo className="plate corner__wide" image={wide} sizes="(max-width: 899px) 178vw, 100vw" />}
        <h2 id="corner-title">{values['corner.title']}</h2>
      </div>
      <div className="corner__body">
        {wraps && <Photo className="plate corner__wraps" image={wraps} sizes="(max-width: 899px) 92vw, 38vw" />}
        <dl className="jobs">
          {values['corner.jobs'].map((job, i) => (
            <div key={i}>
              <dt>{job.title}</dt>
              <dd>{job.text}</dd>
            </div>
          ))}
        </dl>
        {rope && <Photo className="plate corner__rope" image={rope} sizes="(max-width: 899px) 100vw, 58vw" />}
      </div>
    </section>
  );
}
