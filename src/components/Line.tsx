import type { CSSProperties } from 'react';
import type { Face } from '../lib/sorts';
import { setWidth } from '../lib/sorts';

interface LineProps {
  text: string;
  face?: Face;
  className?: string;
}

/** The white a line's outer letters carry at their sides, in ems: taken off, so the letters meet the rules. */
const SIDES: Record<Face, number> = { gothic: 0.045, slab: 0.01 };

/**
 * One line of wood type, justified: its size is whatever makes these letters fill the measure (the nearest
 * container, 100cqi), up to the height its place allows (--rise, the cap height). See src/lib/sorts.ts.
 */
export function Line({ text, face = 'gothic', className = '' }: LineProps) {
  return (
    <span className={`line line--${face} ${className}`} style={{ '--em': (setWidth(text, face) - SIDES[face]).toFixed(3) } as CSSProperties}>
      {text}
    </span>
  );
}
