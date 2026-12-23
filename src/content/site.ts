import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to print them in the second ink, blue.';
const CUT = 'Printed in black dots, like a newspaper. A picture with one strong light works best.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Southpaw Lane', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Poster ink', help: 'The first ink: the headline, the Book buttons and the working rounds of the timer. Text on it is chosen for you.', default: '#c4211c' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The poster. The headline is set in letters as large as the sheet allows, so short is loud.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: `${EMPHASIS} It breaks into lines by itself.`, default: 'One round *at a time*', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'One-to-one boxing coaching for people who have never thrown a punch. One coach. Nobody watching.', maxLength: 180 },
        { type: 'text', id: 'hero.red', label: 'Red corner', help: 'Who is fighting. Empty hides this line.', default: 'You', maxLength: 20 },
        { type: 'text', id: 'hero.blue', label: 'Blue corner', default: 'Last week’s you', maxLength: 24 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a first round', maxLength: 28, required: true },
        { type: 'image', id: 'hero.photo', label: 'Picture in the headline', help: `${CUT} It needs a plain white or transparent background.`, default: { src: '/photos/fists-800.webp', alt: 'Two forearms raised in a boxing guard, both hands wrapped in cotton', width: 800, height: 960 }, aspectRatio: 0.83 },
      ],
    },
    {
      id: 'services',
      label: 'The bill',
      description: 'The heading above your sessions. The sessions themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', default: 'On the bill', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'Every bout is one person and one coach. If you are new, start at the top.', maxLength: 200 },
      ],
    },
    {
      id: 'timer',
      label: 'Round timer',
      description: 'The working clock, and what happens in each round of a first session.',
      fields: [
        { type: 'text', id: 'timer.title', label: 'Heading', default: 'Three minutes\u00a0on, one minute\u00a0off', maxLength: 60, required: true },
        { type: 'longText', id: 'timer.intro', label: 'Text', default: 'That is boxing’s whole timetable. The clock works: start it, stand up, and see how long three minutes is.', maxLength: 240 },
        {
          type: 'list',
          id: 'timer.rounds',
          label: 'Rounds of a first session',
          itemLabel: 'Round',
          maxItems: 12,
          fields: [
            { type: 'text', id: 'title', label: 'Name', default: '', maxLength: 18, required: true },
            { type: 'longText', id: 'text', label: 'What happens', default: '', maxLength: 170, rows: 3 },
          ],
          default: [
            { title: 'Stand', text: 'Feet apart, knees soft, hands up. It feels daft for about a minute.' },
            { title: 'Jab', text: 'The front hand, straight out and straight back. You will do a lot of these.' },
            { title: 'Cross', text: 'The back hand. Most of it comes from the floor, which sounds wrong until you do it.' },
            { title: 'Move', text: 'Small steps around the bag, both ways. Nobody hops.' },
            { title: 'Pads', text: 'The coach holds, you hit. It is louder than you expect.' },
            { title: 'All of it', text: 'Jab, cross, step, breathe. Then you may sit down.' },
          ],
        },
      ],
    },
    {
      id: 'corner',
      label: 'The corner',
      description: 'What the coach does.',
      fields: [
        { type: 'text', id: 'corner.title', label: 'Heading', default: 'What the coach is for', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'corner.jobs',
          label: 'What the coach does',
          itemLabel: 'Job',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Job', default: '', maxLength: 30, required: true },
            { type: 'longText', id: 'text', label: 'Detail', default: '', maxLength: 180, rows: 3 },
          ],
          default: [
            { title: 'Wraps your hands', text: 'Every time, until you can do it yourself without looking.' },
            { title: 'Holds the pads', text: 'You hit what is held up. When you get it right, you will hear it.' },
            { title: 'Watches your feet', text: 'You will be watching the gloves. Everybody does.' },
            { title: 'Tells you to breathe', text: 'You will forget. Everybody does that too.' },
          ],
        },
        { type: 'image', id: 'corner.photo', label: 'Large picture', help: 'Keep the left half dark and quiet: the heading is printed there.', default: { src: '/photos/pads-1600.webp', alt: 'The coach from behind, both pads up, waiting for the next punch in a dark gym', width: 1600, height: 900 }, aspectRatio: 1.78 },
        { type: 'image', id: 'corner.wraps', label: 'Small picture', default: { src: '/photos/wraps-800.webp', alt: 'The coach winding a cotton wrap around someone’s hand', width: 800, height: 1000 }, aspectRatio: 0.8 },
        { type: 'image', id: 'corner.rope', label: 'Wide picture', default: { src: '/photos/rope-1200.webp', alt: 'Feet just off the floor over a blurred skipping rope', width: 1200, height: 800 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'kit',
      label: 'Kit',
      description: 'What to bring and what is there already. One or two words each: they are printed as large as they fit.',
      fields: [
        { type: 'text', id: 'kit.bringTitle', label: 'Bring: heading', default: 'You bring', maxLength: 30, required: true },
        { type: 'list', id: 'kit.bring', label: 'Bring', itemLabel: 'Thing', maxItems: 5, fields: [{ type: 'text', id: 'title', label: 'Thing', default: '', maxLength: 22, required: true }], default: [{ title: 'Water' }, { title: 'An old T-shirt' }, { title: 'Flat shoes' }] },
        { type: 'text', id: 'kit.hereTitle', label: 'Already there: heading', default: 'We have', maxLength: 30, required: true },
        { type: 'list', id: 'kit.here', label: 'Already there', itemLabel: 'Thing', maxItems: 5, fields: [{ type: 'text', id: 'title', label: 'Thing', default: '', maxLength: 22, required: true }], default: [{ title: 'Gloves' }, { title: 'Hand wraps' }, { title: 'Rope' }] },
        { type: 'longText', id: 'kit.note', label: 'Note', default: 'Borrow ours for as long as you like. You will want your own the first time you put on gloves somebody else has just taken off.', maxLength: 240 },
        { type: 'image', id: 'kit.photo', label: 'Picture', help: `${CUT} It needs a plain white or transparent background.`, default: { src: '/photos/gloves-800.webp', alt: 'A pair of worn boxing gloves hanging by their laces from a nail', width: 800, height: 1333 }, aspectRatio: 0.6 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      description: 'The first question is printed largest. Give it a one-word answer first, then the rest.',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: 'Printed above the other questions.', default: 'Also fair questions', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 360, rows: 4 },
          ],
          default: [
            { question: 'Will I get hit?', answer: 'No. You hit the bag and you hit the pads. Nothing on this bill hits back.' },
            { question: 'Do I have to get fit first?', answer: 'No. You will be out of breath whatever you do, which is what the minute off is for. If a doctor has told you to take it easy, ask them before you book.' },
            { question: 'Who else will be there?', answer: 'The coach. Each session is booked by one person, for one person.' },
            { question: 'I’m left-handed. Is that a problem?', answer: 'You will stand the other way round, right hand in front. It is called southpaw, and it is on the sign.' },
            { question: 'What if I can’t make it?', answer: 'Call or write and we will find you another time.' },
            { question: 'How do I pay?', answer: 'In person, at your session. Nothing is taken online.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The ticket near the end of the page. The heading is also the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'Get on the bill', maxLength: 40, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Choose a session and a time, then leave a name to put on the card.', maxLength: 200 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Find the door', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Steel door, brick wall, one lamp. If you can hear a bell, that is only the timer. Come in.', maxLength: 260 },
        { type: 'image', id: 'visit.photo', label: 'Picture of the entrance', default: { src: '/photos/door-1000.webp', alt: 'A steel door in a brick wall at night, lit by one lamp', width: 1000, height: 1250 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Set in League Gothic, Alfa Slab One and Rokkitt.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Southpaw Lane · One-to-one boxing coaching, Philadelphia', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'One-to-one boxing coaching for beginners in Philadelphia. See every session with its length and price, try the round timer and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
