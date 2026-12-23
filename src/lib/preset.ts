import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one session for one person with one coach
 */
export const sitePreset = {
  id: 'boxing-coaching',
  label: 'Boxing Coaching',
  terminology: { customer: 'boxer', customers: 'boxers', booking: 'session', bookings: 'sessions' },
  previewBusiness: {
    name: 'Southpaw Lane',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@southpawlane.example', phone: '(215) 555-0153', address: '1830 Frankford Avenue, Philadelphia, PA' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 720,
    maxAdvanceDays: 45,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '06:30', end: '12:00' },
    { weekday: 1, start: '16:00', end: '20:00' },
    { weekday: 2, start: '06:30', end: '12:00' },
    { weekday: 2, start: '16:00', end: '20:00' },
    { weekday: 3, start: '06:30', end: '12:00' },
    { weekday: 3, start: '16:00', end: '20:00' },
    { weekday: 4, start: '06:30', end: '12:00' },
    { weekday: 4, start: '16:00', end: '20:00' },
    { weekday: 5, start: '06:30', end: '14:00' },
    { weekday: 6, start: '08:00', end: '13:00' },
  ],
  services: [
    {
      name: 'First Round',
      description: 'Hands wrapped, a stance, a jab, a cross, then rounds on the pads. Good for: anyone who has never done this',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 4500,
      priceFrom: false,
    },
    {
      name: 'One-to-One Session',
      description: 'Bag, pads, and whatever went wrong last time. Good for: every session after the first',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 8500,
      priceFrom: false,
    },
    {
      name: 'Technique & Footwork',
      description: 'Slow work in front of the mirror. Less sweat, more thinking. Good for: fixing one thing properly',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 8500,
      priceFrom: false,
    },
    {
      name: 'Pad Work Half-Hour',
      description: 'Wraps on, pads up, go. Talking comes afterwards. Good for: a lunch break',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 5000,
      priceFrom: false,
    },
    {
      name: 'Early Bell',
      description: 'A shorter session for the first times of the day. Good for: boxing before work',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 6500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
