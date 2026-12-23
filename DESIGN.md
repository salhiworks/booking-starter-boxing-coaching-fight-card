# Fight Card: the design system

**The idea.** A one-to-one boxing coach for people who have never thrown a punch, sold with the most confident piece of printing the sport ever made: the letterpress fight bill. The joke is in the billing. The two names on the card are you and last week's you. The sheet is set the way a good printer would set it: wood type cut to the measure, real rules, two inks and black, one picture printed in dots. It is a working poster, so there are no stars, no torn edges, no brown paper and no fake age.

## Colour

| Token | Value | Role |
|---|---|---|
| `--paper` | `#eee5d0` | Newsprint. The page, and the text on every solid ink |
| `--raised` | `#f6f0e1` | Card stock: the ticket and the booking window |
| `--ink` | `#161310` | Black: rules, pictures in dots, body headings, the imprint |
| `--accent` | `#c4211c` | First ink, the red corner: headline, Book, working rounds. The owner can change it (`brand.accent`); text on it is worked out by the page |
| `--blue` | `#1b3d8f` | Second ink, the blue corner: `*emphasised*` words, the undercard, the timer at rest |

Two inks printed over each other darken (`mix-blend-mode: multiply`), as they would on a press. Nothing else is tinted, blended or shaded. There are no gradients, no shadows and no rounded corners.

## Type

- **League Gothic**, capitals: every line that has to fill a measure.
- **Alfa Slab One**: section headings, corners, buttons. Short words use it large, because a fat slab fills a line at a sensible height.
- **Rokkitt Variable** 500–700: everything that is read. Never below 15 px in a sentence.

**Lines are justified by size, never by spacing.** `src/lib/sorts.ts` is the type case: it holds the measured width of every letter in the two display faces, so a line knows its own length before it is painted. `<Line>` sets one line to its container and `--rise` caps its height. The headline breaks itself into two to four lines of nearly equal length. If you change a display face, measure the new one and replace its table.

**Ink.** `.inked` prints pinholes in a solid (`--ink-grain`, noise drawn by the browser). It belongs to four very large lines: the headline, the main event, the first question and "Find the door". Anything smaller is printed clean.

**Pictures** come two ways. `<Cut>` is a halftone block, in black dots with the paper showing through: the fists, the pointing hand, the gloves. The rest are full-tone plates multiplied on newsprint, so their white is the paper.

## Composition

The grid is the sheet: one gutter, everything set to it, rules at 2 px (between lines) and 6 px (between parts). Each section is a different piece of printing.

1. **Poster** (`#top`): both lines of the headline open around the fists; the date line on top is the next free time from the booking system; the corners; the red strip at the foot books the first session.
2. **The bill** (`#services`): one main event across the sheet, the others as an undercard. Every line has its length, price and Book.
3. **The clock** (`#timer`): one solid ink from edge to edge.
4. **The corner** (`#corner`): dark, photographic, quiet type.
5. **Kit** (`#kit`): two short lists as wood type with a pair of gloves on a nail between them.
6. **Questions** (`#questions`): the only question that matters, at full width, with a one-word answer.
7. **The ticket** (`#book`) and **the door** (`#visit`): a card with a perforated stub, then the address and the whole week.

**Below 900 px it is a handbill, set again for a tall sheet.** The headline takes the full width, one line at the head and one at the foot, and the fists are printed over both. The timer puts its button straight after the figures. The gloves hang down the right side past both lists. Book stays in the header all the way down, and the first screen ends in the red strip.

## Signature: the round clock

A real interval timer that walks through a first session. Each round has a name and one sentence. The whole sheet changes ink with the phase: blue at rest, black for "Get ready", red for the working round. Press a round to jump to it; choose 1, 2 or 3 minutes, 30 or 60 seconds of rest and up to 12 rounds. It counts against the clock on the wall, so a sleeping tab does not lose time, and it keeps the screen awake where the browser allows it.

It is **silent until "Bell is off" is pressed**. Then it rings once at each end of a round, knocks at ten seconds and rings three times at the last bell. Screen readers hear one sentence per phase, never the seconds. All of it works from the keyboard.

## Motion

The ink change of the clock (0.35 s of opacity), the fill of a round, the phone menu's bars, and the booking window arriving. Hover changes ink: a red block turns black. Nothing moves while you scroll, nothing waits for a scroll to appear, and `prefers-reduced-motion` removes the rest.

## The booking window

The ticket, being filled in: a card with a red head, sessions listed as on the bill, times in League Gothic, and the summary behind the perforation as the stub. All of it is at the end of `site.css`; the logic is the engine's.

## What not to do

- No stars, distressed edges, sepia or "vintage" ornaments. More wear is not more character.
- No third ink, and no ink on small text except `--accent-ink` and `--blue` on paper.
- No letter-spacing to fill a line. Change the size, the face or the words.
- No `.inked` below about 100 px, and no `<Cut>` for a picture with a background.
- No sound that nobody asked for.
- No records, belts, titles, weights or years of experience in the copy: the coach adds what is true.

## Review rounds

**Round 1.** The ink wear was far too heavy and read as "vintage": cut back to pinholes and removed from every smaller line. The poster was taller than a tablet. The timer's button fell below the fold on phones. The kit was two screens of list on a phone. The address was as loud as the first question, so the section became "Find the door".

**Round 2.** The clock's figures were loose and its settings sat under the fold at 1440 × 900: tighter figures, one screen. Dots showed around the gloves, so the background came off. Hours broke in the middle of a time. The booking window was correct and anonymous: it became the ticket. Wood-type lines stopped a few pixels short of the rules: the side white of the outer letters is now taken off.

**Round 3.** At 768 the picture still pushed the red strip off the screen, and the gloves printed over the note. At 1024 the fist covered "Next free session" and the main event's text slipped under its price. At 320 the strip was 21 px too wide. All corrected and looked at again at 320, 360, 390, 768, 1024, 1440 and 1920.
