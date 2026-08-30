import { Phone } from 'lucide-react';
import { BIZ } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

/**
 * One ask, repeated down the page at three escalating intensities:
 *   edge  — a quiet rail, accent used only as an edge block
 *   dark  — a cinematic band over conduit texture, slow-panning
 *   flood — the page's single full-accent moment
 * Same layout entry each time; the variety is spent on treatment, not pattern.
 */
export default function CtaBand({ variant = 'edge', kicker, line }) {
  const ref = useReveal({ threshold: 0.25 });

  return (
    <section className={`ctaband ctaband--${variant}`} ref={ref} aria-label="Contact us">
      {variant === 'dark' && (
        <>
          <div className="ctaband__bg" aria-hidden="true">
            <picture>
              <source media="(max-width: 900px)" srcSet="/img/conduit-900.webp" />
              <img src="/img/conduit-1600.webp" alt="" loading="lazy" decoding="async" />
            </picture>
          </div>
          <div className="ctaband__wash" aria-hidden="true" />
        </>
      )}

      <div className="wrap ctaband__inner" data-reveal="rise-sm">
        <div className="ctaband__copy">
          {kicker && <h2 className="ctaband__kicker t-label">{kicker}</h2>}
          <p className="ctaband__line">{line}</p>
        </div>

        <div className="ctaband__actions">
          <a className="ctaband__tel t-num sweep" href={BIZ.phoneHref}>
            {BIZ.phone}
          </a>
          <a
            className={`btn ${variant === 'flood' ? 'btn--solid-dark' : 'btn--primary'}`}
            href={BIZ.phoneHref}
          >
            <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
            Call For A Quote
          </a>
        </div>
      </div>
    </section>
  );
}
