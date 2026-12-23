/**
 * The printer's type case. A wood-type line is justified by choosing the size at which its letters fill the measure,
 * so the page has to know how wide each letter is. These are the advance widths (and the pairs that close up) of the
 * two display faces, in thousandths of the type size, measured from the bundled fonts. With them a line knows its own
 * length before it is painted: no measuring in the browser, no jump when the fonts arrive.
 * Changing a display face? Measure the new one and replace its table.
 */
export type Face = 'gothic' | 'slab';

const CASE: Record<Face, { width: Record<string, number>; kern: Record<string, number> }> = {
  // League Gothic
  gothic: {
    width: {
      "0": 354, "1": 240, "2": 363, "3": 352, "4": 351, "5": 342, "6": 342, "7": 307, "8": 340, "9": 342, A: 389, B: 364, C: 358, D: 372,
      E: 327, F: 301, G: 363, H: 380, I: 188, J: 212, K: 375, L: 295, M: 484, N: 395, O: 358, P: 352, Q: 358, R: 357,
      S: 338, T: 332, U: 368, V: 362, W: 512, X: 374, Y: 358, Z: 316, " ": 154, ".": 157, ",": 151, ":": 177, ";": 177, "!": 177,
      "?": 343, "'": 151, "’": 151, "‘": 151, "“": 305, "”": 305, "\"": 260, "&": 423, "-": 217, "–": 394, "—": 475, "/": 352, "(": 274, ")": 274,
      "$": 306, "£": 423, "€": 397, "#": 614, "+": 518, "*": 331, "·": 105,
    },
    kern: {
      "74": -12, AS: -10, AT: -50, AV: -40, AW: -40, AY: -25, BY: -10, LA: 10, LT: -50, LY: -20, OT: -10, TA: -50, VA: -40, WA: -40,
      YA: -25, "-7": -20,
    },
  },
  // Alfa Slab One
  slab: {
    width: {
      "0": 732, "1": 522, "2": 649, "3": 623, "4": 694, "5": 651, "6": 693, "7": 648, "8": 700, "9": 693, A: 806, B: 775, C: 722, D: 804,
      E: 713, F: 632, G: 782, H: 840, I: 420, J: 666, K: 835, L: 653, M: 1143, N: 942, O: 792, P: 738, Q: 810, R: 800,
      S: 674, T: 780, U: 781, V: 786, W: 1207, X: 800, Y: 776, Z: 689, " ": 300, ".": 244, ",": 245, ":": 244, ";": 245, "!": 339,
      "?": 630, "'": 193, "’": 210, "‘": 210, "“": 386, "”": 386, "\"": 356, "&": 828, "-": 389, "–": 553, "—": 939, "/": 423, "(": 374, ")": 374,
      "$": 684, "£": 632, "€": 721, "#": 732, "+": 576, "*": 409, "·": 204,
    },
    kern: {
      AC: -30, AG: -30, AO: -30, AQ: -30, AT: -120, AU: -40, AV: -110, AW: -110, AY: -140, BT: -16, BV: -10, BW: -10, BY: -18, DA: -30,
      DV: -20, DW: -20, DX: -24, DY: -30, FA: -100, FJ: -96, GV: -40, GW: -40, GX: -20, GY: -34, KC: -30, KG: -30, KO: -30, KQ: -30,
      LT: -140, LU: -30, LV: -130, LW: -130, LY: -160, OA: -30, OV: -20, OW: -20, OX: -24, OY: -30, PA: -100, PJ: -160, PX: -10, QV: -30,
      QW: -30, QY: -30, RT: -36, RU: -34, RV: -44, RW: -44, RY: -40, SY: -20, TA: -110, TJ: -110, UA: -40, VA: -120, VC: -20, VG: -20,
      VJ: -90, VO: -20, VQ: -20, WA: -120, WC: -20, WG: -20, WJ: -90, WO: -20, WQ: -20, XC: -24, XG: -24, XO: -24, XQ: -24, YA: -140,
      YC: -30, YG: -30, YJ: -100, YO: -30, YQ: -30,
    },
  },
};
/** A letter the table does not know (another alphabet): a wide guess, so the line is never too long. */
const UNKNOWN: Record<Face, number> = { gothic: 440, slab: 900 };

/** The length of a line set in capitals, in ems of its own type size. */
export function setWidth(text: string, face: Face): number {
  const { width, kern } = CASE[face];
  const letters = [...text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toUpperCase()];
  let total = 0;
  letters.forEach((c, i) => {
    total += (width[c] ?? UNKNOWN[face]) + (kern[c + (letters[i + 1] ?? '')] ?? 0);
  });
  return Math.max(0.2, total / 1000);
}

/** The face that fills a measure best at a given height: short lines want the fat slab, long ones the tall gothic. */
export const faceFor = (text: string, measure: number): Face => (setWidth(text, 'gothic') < measure ? 'slab' : 'gothic');

export interface Word {
  text: string;
  /** Marked with *asterisks* by the owner: set in the second ink. */
  second: boolean;
}

/** "One round *at a time*" → its words, each knowing its ink. */
export function wordsOf(text: string): Word[] {
  return text.split(/\*([^*]+)\*/g).flatMap((part, i) =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => ({ text: t, second: i % 2 === 1 })),
  );
}

const wide = (words: readonly Word[]) => setWidth(words.map((w) => w.text).join(' '), 'gothic');

/** Break a headline into lines of nearly equal length, the way a compositor would: two for a few words, four at most. */
export function compose(words: readonly Word[]): Word[][] {
  const total = wide(words);
  const count = Math.min(words.length, total > 15 ? 4 : total > 8.5 ? 3 : 2);
  let best: Word[][] = [words.slice()];
  let score = Infinity;
  const walk = (from: number, left: number, lines: Word[][]) => {
    if (left === 1) {
      const all = [...lines, words.slice(from)];
      const lengths = all.map(wide);
      const spread = Math.max(...lengths) - Math.min(...lengths);
      if (spread < score) [best, score] = [all, spread];
      return;
    }
    for (let i = from + 1; i <= words.length - (left - 1); i++) walk(i, left - 1, [...lines, words.slice(from, i)]);
  };
  if (count > 1) walk(0, count, []);
  return best;
}

/** Where to open a line for the cut: the space nearest its middle. A line of one word is not opened. */
export function openLine(line: readonly Word[]): [Word[], Word[]] {
  let at = line.length;
  let score = Infinity;
  for (let i = 1; i < line.length; i++) {
    const d = Math.abs(wide(line.slice(0, i)) - wide(line.slice(i)));
    if (d < score) [at, score] = [i, d];
  }
  return [line.slice(0, at), line.slice(at)];
}
