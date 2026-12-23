# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this boxing coaching website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
Who I coach: <e.g. complete beginners, mostly over 30>
What happens in a first session, in order: <e.g. wraps, stance, jab, cross, pads>
What to bring, and what I lend: <e.g. bring water and flat shoes; gloves and wraps are here>
Licence, first aid or insurance I really hold (or none): <e.g. none to mention yet>
How to find the door: <e.g. steel door beside the bakery, ring twice>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, red corner, blue corner, main button
   - The bill: heading, text
   - Round timer: heading, text, rounds of a first session
   - The corner: heading, what the coach does
   - Kit: bring: heading, bring, already there: heading, already there, note
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no record, titles, licence, certificates or years of experience for the coach. If you hold a coaching licence, first-aid training or insurance, say so in your own words and only if it is current.
- No promise about fitness, weight, confidence or safety. The page says what happens in a session.
- The form never asks about health. The page tells people who have been told to take it easy to ask their doctor before they book.
- One coach and one person per session: the copy never suggests a class, a gym floor to use or a choice of coach.
- Every price is for one session, paid in person.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page bills a session as the **main event** when its name contains *first*, *intro*, *introduction*, *trial* or *taster*; the first one of them wins. Every other session goes on the undercard. With no such name, all of them are listed as equal bouts. Two or three words per name print largest.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- **Headline:** short is loud. Two to six words fill the poster best; more words make smaller lines.
- **The two corners:** Website → First screen. Empty one of them and the line disappears.
- **The round timer:** Website → Round timer. Each round is a name and a sentence; the number of rounds follows your list.
- **The first question** is printed across the page. Start its answer with one word, then a full stop.
- **Licence and insurance:** the sample mentions none. Add yours to an answer under Questions, only while it is current.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
