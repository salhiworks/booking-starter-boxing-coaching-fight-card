/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#services', label: 'The bill' },
  { href: '#timer', label: 'The timer' },
  { href: '#corner', label: 'The coach' },
  { href: '#kit', label: 'Kit', header: false },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Find us' },
];
