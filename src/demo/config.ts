import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'boxing-coaching-fight-card',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@southpawlane.example',
  referencePrefix: 'SL',
  sampleNotes: [
    'Never boxed before. I am left-handed, if that changes anything.',
    'Did a few group classes years ago and want to learn the footwork properly this time.',
    'Coming straight from work, so I may still be changing my shoes when we start.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Dana Kowalczyk', email: 'dana.k@example.com', phone: '(215) 555-0107' },
    { name: 'Marcus Bell', email: 'marcus.bell@example.com', phone: '(215) 555-0112' },
    { name: 'Priya Nair', email: 'priya.nair@example.com', phone: '(215) 555-0118' },
    { name: 'Tom Gallagher', email: 'tom.g@example.com', phone: '(215) 555-0124' },
    { name: 'Rosa Medina', email: 'rosa.medina@example.com', phone: '(215) 555-0131' },
    { name: 'Andre Whitfield', email: 'andre.w@example.com', phone: '(215) 555-0139' },
    { name: 'Lucy Tran', email: 'lucy.tran@example.com', phone: '(215) 555-0146' },
    { name: 'Sam Oyelaran', email: 'sam.oyelaran@example.com', phone: '(215) 555-0158' },
    { name: 'Beth Schneider', email: 'beth.s@example.com', phone: '(215) 555-0163' },
    { name: 'Victor Rossi', email: 'victor.rossi@example.com', phone: '(215) 555-0177' },
  ],
};
