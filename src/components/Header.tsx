import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/** The sheet's top line: the name, the sections and Book. It stays in reach while the page scrolls. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader();
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  return (
    <header className={`masthead${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="masthead__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`} onClick={() => setOpen(false)}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="masthead__nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="masthead__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        Book
      </a>
      <button type="button" className="masthead__toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="masthead__bars" aria-hidden="true" />
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="phone-menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
