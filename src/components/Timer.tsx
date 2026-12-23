import { useEffect, useMemo, useRef, useState } from 'react';
import type { SiteValues } from '../lib/content';
import { knock, ringBell, wakeBell } from '../lib/bell';
import { READY, useRoundTimer } from '../lib/useRoundTimer';
import type { Phase, TimerPlan } from '../lib/useRoundTimer';
import { Line } from './Line';

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const spoken = (seconds: number) => {
  const [m, s] = [Math.floor(seconds / 60), seconds % 60];
  return [m && `${m} minute${m > 1 ? 's' : ''}`, s && `${s} second${s > 1 ? 's' : ''}`].filter(Boolean).join(' ') || 'no time';
};

interface ChoiceProps {
  legend: string;
  name: string;
  options: readonly number[];
  value: number;
  onChange: (value: number) => void;
}

function Choice({ legend, name, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset className="setting">
      <legend>{legend}</legend>
      <div className="setting__row">
        {options.map((seconds) => (
          <label key={seconds} className="setting__option">
            <input type="radio" name={name} checked={value === seconds} onChange={() => onChange(seconds)} />
            <span aria-hidden="true">{clock(seconds)}</span>
            <span className="sr-only">{spoken(seconds)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The working round clock, and the walk through a first session: every round has its own name and sentence.
 * The sheet changes ink with the phase: blue corner while you rest, red while you work, black while you get ready.
 * Silent until the bell is switched on; the screen stays awake while it runs where the browser allows it.
 */
export function Timer({ values }: { values: SiteValues }) {
  const script = values['timer.rounds'];
  const [plan, setPlan] = useState<TimerPlan>(() => ({ round: 180, rest: 60, rounds: Math.max(1, script.length) }));
  const { phase, running, begun, start, pause, goTo, reset } = useRoundTimer(plan);
  const [bell, setBell] = useState(false);
  const [full, setFull] = useState(false);
  const section = useRef<HTMLElement>(null);
  const canFill = typeof document !== 'undefined' && document.fullscreenEnabled;

  const change = (next: Partial<TimerPlan>) => {
    reset();
    setPlan((p) => ({ ...p, ...next }));
  };
  // Rounds past the end of the script repeat its last one.
  const stepOf = (round: number) => script[Math.min(round, script.length - 1)] ?? { title: '', text: '' };
  const seconds = Math.ceil(phase.left);
  const step = stepOf(phase.kind === 'rest' ? phase.round + 1 : phase.round);
  const [heading, text] = says(phase, step);

  // Sound: one bell to start and to stop a round, three at the end, wood at ten seconds. Only when a line was really crossed just now.
  const last = useRef<{ key: string; left: number }>({ key: '', left: 0 });
  useEffect(() => {
    const key = `${phase.kind}${phase.round}`;
    const before = last.current;
    last.current = { key, left: seconds };
    if (!bell || !before.key) return;
    if (before.key !== key) {
      if (phase.kind === 'done') ringBell(3);
      else if (running && phase.kind !== 'ready' && phase.length - phase.left < 2) ringBell();
    } else if (running && phase.kind === 'work' && before.left > 10 && seconds === 10) knock();
  }, [bell, phase, running, seconds]);

  // A phone on the floor would go dark in the middle of a round.
  useEffect(() => {
    if (!running || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let ended = false;
    const ask = () => {
      if (document.visibilityState !== 'visible') return;
      navigator.wakeLock.request('screen').then((l) => (ended ? void l.release() : (lock = l))).catch(() => undefined);
    };
    ask();
    document.addEventListener('visibilitychange', ask);
    return () => {
      ended = true;
      document.removeEventListener('visibilitychange', ask);
      void lock?.release().catch(() => undefined);
    };
  }, [running]);

  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === section.current);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const announcement = useMemo(() => {
    if (!begun) return '';
    if (phase.kind === 'ready') return `Get ready. Round ${phase.round + 1} starts in ${READY} seconds.`;
    if (phase.kind === 'work') return `Round ${phase.round + 1} of ${plan.rounds}. ${step.title}. ${spoken(plan.round)}.`;
    if (phase.kind === 'rest') return `Rest. ${spoken(plan.rest)}. Next: ${step.title}.`;
    return 'That was the last bell.';
  }, [begun, phase.kind, phase.round, plan, step.title]);

  const position =
    phase.kind === 'done' ? 'Last bell' : phase.kind === 'ready' ? 'Hands up' : phase.kind === 'rest' ? 'One corner, one stool' : `Round ${phase.round + 1} of ${plan.rounds}`;

  return (
    <section ref={section} id="timer" className="timer" data-phase={begun ? phase.kind : 'idle'} aria-labelledby="timer-title">
      <div className="timer__head">
        <h2 id="timer-title">{values['timer.title']}</h2>
        {values['timer.intro'] && <p>{values['timer.intro']}</p>}
      </div>

      <div className="timer__clock">
        <div className="clock" aria-hidden="true">
          {[...clock(seconds)].map((c, i) => (
            <span key={i} className={c === ':' ? 'clock__colon' : 'clock__digit'}>
              {c}
            </span>
          ))}
        </div>
        <p className="sr-only" role="timer">
          {spoken(seconds)} left
        </p>
      </div>

      <div className="timer__now">
        <p className="timer__position">{position}</p>
        <div className="timer__name">
          <Line text={heading} />
        </div>
        <p className="timer__text">{text}</p>
        <div className="timer__controls">
          <button type="button" className="clock-button" onClick={running ? pause : start}>
            {running ? 'Pause' : begun && phase.kind !== 'done' ? 'Carry on' : phase.kind === 'done' ? 'Start again' : 'Start the clock'}
          </button>
          {begun && (
            <button type="button" className="clock-link" onClick={reset}>
              Reset
            </button>
          )}
          <button
            type="button"
            className="clock-link"
            onClick={() => {
              const on = !bell && wakeBell();
              setBell(on);
              if (on) ringBell();
            }}
          >
            {bell ? 'Bell is on' : 'Bell is off'}
          </button>
          {canFill && (
            <button type="button" className="clock-link" onClick={() => void (full ? document.exitFullscreen() : section.current?.requestFullscreen())?.catch(() => undefined)}>
              {full ? 'Leave full screen' : 'Full screen'}
            </button>
          )}
        </div>
      </div>

      <ol role="list" className="rounds" aria-label="Rounds" style={{ '--rest': plan.rest / plan.round } as React.CSSProperties}>
        {Array.from({ length: plan.rounds }, (_, i) => {
          const current = phase.round === i && phase.kind !== 'done';
          const done = phase.kind === 'done' || i < phase.round || (current && phase.kind === 'rest');
          const part = done ? 1 : current && phase.kind === 'work' ? 1 - phase.left / phase.length : 0;
          return (
            <li key={i}>
              <button type="button" aria-current={current ? 'step' : undefined} onClick={() => goTo(i)}>
                <span className="rounds__fill" style={{ transform: `scaleX(${part})` }} aria-hidden="true" />
                <span className="rounds__number">
                  <span className="sr-only">Round </span>
                  {i + 1}
                </span>{' '}
                <span className="rounds__name">{stepOf(i).title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="settings">
        <Choice legend="Round" name="round" options={[60, 120, 180]} value={plan.round} onChange={(round) => change({ round })} />
        <Choice legend="Rest" name="rest" options={[30, 60]} value={plan.rest} onChange={(rest) => change({ rest })} />
        <div className="setting" role="group" aria-label="Number of rounds">
          <span className="setting__legend" aria-hidden="true">
            Rounds
          </span>
          <div className="setting__row">
            <button type="button" aria-label="One round fewer" disabled={plan.rounds <= 1} onClick={() => change({ rounds: plan.rounds - 1 })}>
              −
            </button>
            <output aria-live="polite">{plan.rounds}</output>
            <button type="button" aria-label="One round more" disabled={plan.rounds >= 12} onClick={() => change({ rounds: plan.rounds + 1 })}>
              +
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status">
        {announcement}
      </p>
    </section>
  );
}

function says(phase: Phase, step: { title: string; text: string }): [string, string] {
  if (phase.kind === 'ready') return ['Get ready', `First: ${step.title}. ${step.text}`];
  if (phase.kind === 'rest') return ['Rest', `Breathe through your nose. Next: ${step.title}.`];
  if (phase.kind === 'done') return ['Sit down', 'That is a first session, minus the coach and the noise.'];
  return [step.title, step.text];
}
