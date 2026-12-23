import { useCallback, useEffect, useMemo, useState } from 'react';

/** Seconds, except `rounds`. */
export interface TimerPlan {
  round: number;
  rest: number;
  rounds: number;
}

export interface Phase {
  kind: 'ready' | 'work' | 'rest' | 'done';
  /** The round it belongs to, from 0. A rest belongs to the round it follows. */
  round: number;
  /** Seconds left, exact. */
  left: number;
  length: number;
}

/** A moment to raise your hands before the first bell. */
export const READY = 10;

const startOf = (plan: TimerPlan, round: number) => round * (plan.round + plan.rest);
const totalOf = (plan: TimerPlan) => plan.rounds * plan.round + (plan.rounds - 1) * plan.rest;

/** Where the clock stands `at` seconds into the plan. Before `lead` it is still getting ready. */
export function phaseAt(plan: TimerPlan, at: number, lead: number): Phase {
  const cycle = plan.round + plan.rest;
  if (at < lead) return { kind: 'ready', round: Math.min(plan.rounds - 1, Math.round(lead / cycle)), left: lead - at, length: READY };
  if (at >= totalOf(plan)) return { kind: 'done', round: plan.rounds - 1, left: 0, length: plan.round };
  const round = Math.floor(at / cycle);
  const into = at - round * cycle;
  return into < plan.round
    ? { kind: 'work', round, left: plan.round - into, length: plan.round }
    : { kind: 'rest', round, left: cycle - into, length: plan.rest };
}

/**
 * A round clock. It counts from the real time of day, never by adding up ticks, so it stays right when the tab is
 * in the background or the phone was asleep for a moment.
 */
export function useRoundTimer(plan: TimerPlan) {
  /** Seconds into the plan while stopped, or as last read while running. */
  const [at, setAt] = useState(0);
  const [lead, setLead] = useState(0);
  /** The clock time (ms) at which the plan was at 0 — set only while running. */
  const [origin, setOrigin] = useState<number | null>(null);
  /** Started and not reset: Start then means "carry on", without another ten seconds to get ready. */
  const [begun, setBegun] = useState(false);
  const total = totalOf(plan);

  useEffect(() => {
    if (origin === null) return;
    const read = () => {
      const now = (Date.now() - origin) / 1000;
      setAt(Math.min(now, total));
      if (now >= total) setOrigin(null);
    };
    read();
    const id = window.setInterval(read, 200);
    document.addEventListener('visibilitychange', read);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', read);
    };
  }, [origin, total]);

  const phase = useMemo(() => phaseAt(plan, at, lead), [plan, at, lead]);

  const start = useCallback(() => {
    if (begun && at < total) return setOrigin(Date.now() - at * 1000);
    const from = at >= total ? 0 : at;
    setLead(from);
    setAt(from - READY);
    setBegun(true);
    setOrigin(Date.now() - (from - READY) * 1000);
  }, [at, begun, total]);

  const pause = useCallback(() => {
    if (origin !== null) setAt((Date.now() - origin) / 1000);
    setOrigin(null);
  }, [origin]);

  /** Go to the start of a round: carries on from there while running, waits there while stopped. */
  const goTo = useCallback(
    (round: number) => {
      const to = startOf(plan, round);
      setLead(to);
      setAt(to);
      if (origin !== null) setOrigin(Date.now() - to * 1000);
      else setBegun(false);
    },
    [origin, plan],
  );

  const reset = useCallback(() => {
    setOrigin(null);
    setLead(0);
    setAt(0);
    setBegun(false);
  }, []);

  return { phase, running: origin !== null, begun, start, pause, goTo, reset };
}
