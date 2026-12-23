import type { SiteImage } from '@profitstudio/booking-engine';
import { Photo } from './Photo';

interface CutProps {
  image: SiteImage | null;
  sizes: string;
  priority?: boolean;
  className?: string;
  small?: { key: string; media: string; sizes: string };
}

/**
 * A "cut": printers' word for the picture block in a poster. The photograph is screened into black dots by CSS
 * (.cut in site.css), so an owner's own picture is printed the same way as the ones the site ships with.
 */
export function Cut({ image, className = '', ...photo }: CutProps) {
  if (!image) return null;
  return (
    <div className={`cut ${className}`}>
      <Photo image={image} {...photo} />
    </div>
  );
}
