/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the gym',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the coach',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the gym',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the time on the gym’s own clock',
  /** One booking, singular and plural, and with its article. */
  booking: 'session',
  bookings: 'sessions',
  aBooking: 'a session',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Session', title: 'Choose a session' },
    time: { label: 'Day and time', title: 'Choose a day and time' },
    details: { label: 'Your name', title: 'Who is it for?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the gym, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. The coach agrees the rest with you first',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'The person who will be boxing.',
  phoneHint: 'Only used if we need to reach you about this session.',
  notesLabel: 'Anything the coach should know',
  notesHint: 'Boxed before? Left-handed? Say so. Please leave out medical and card details.',

  /** Buttons. */
  confirmButton: 'Confirm my session',
  requestButton: 'Send my request',
  againButton: 'Book another session',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the coach checks the calendar',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the coach',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(_serviceName: string, pending: boolean): string {
  return pending
    ? 'Until it’s confirmed, this is a request, not a confirmed time.'
    : 'Bring water and flat shoes. Come a few minutes early if you want your hands wrapped without a hurry.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 *
 * On the page the first session of `main` is the main event, set across the whole sheet. Without one
 * (no name says first, intro, trial or taster) the page prints a plain card of equal bouts.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'main', label: 'Main event', test: /\b(first|intro|introduction|trial|taster)\b/i },
  { id: 'under', label: 'Undercard', test: /./ },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'ledger',
};
