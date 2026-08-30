import { Phone } from 'lucide-react';
import { BIZ } from '../data/site.js';
import { useScrolledPast } from '../hooks/useReveal.js';

/** Mobile only. Call-only, per the header's own mobile behaviour. */
export default function StickyCall() {
  const show = useScrolledPast(420);

  return (
    <div className={`stickycall${show ? ' is-visible' : ''}`} aria-hidden={!show}>
      <a className="stickycall__link" href={BIZ.phoneHref} tabIndex={show ? 0 : -1}>
        <span className="stickycall__icon" aria-hidden="true">
          <Phone size={16} strokeWidth={2.6} />
        </span>
        <span className="stickycall__text">
          <span className="stickycall__label t-label">Call A Master Electrician</span>
          <span className="stickycall__num t-num">{BIZ.phone}</span>
        </span>
      </a>
    </div>
  );
}
