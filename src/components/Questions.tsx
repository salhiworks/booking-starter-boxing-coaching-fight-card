import type { SiteValues } from '../lib/content';
import { Line } from './Line';

/** "No. You hit the bag." → the short answer, printed large, and the rest. */
function shortFirst(answer: string): [string, string] {
  const m = /^(\S{1,10}[.!])\s+(\S[\s\S]*)$/.exec(answer.trim());
  return m ? [m[1], m[2]] : ['', answer];
}

/** The question everybody asks first gets the sheet to itself. The others follow in plain text. */
export function Questions({ values }: { values: SiteValues }) {
  const [first, ...others] = values['questions.items'];
  if (!first) return null;
  const [short, rest] = shortFirst(first.answer);
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">{values['questions.title']}</h2>
      <div className="asked">
        <h3>
          <Line text={first.question} className="inked" />
        </h3>
        <p className="asked__answer">
          {short && <strong className="asked__short">{short}</strong>} <span className="asked__rest">{rest}</span>
        </p>
      </div>
      <dl className="answers">
        {others.map((q, i) => (
          <div key={i}>
            <dt>{q.question}</dt>
            <dd>{q.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
