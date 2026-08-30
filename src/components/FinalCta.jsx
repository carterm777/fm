import { Phone, MessageSquareText, Camera } from 'lucide-react';
import { BIZ } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

export default function FinalCta() {
  const ref = useReveal({ threshold: 0.2 });

  return (
    <section className="finalcta" id="contact" ref={ref}>
      <div className="finalcta__bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 900px)" srcSet="/img/consult-900.webp" />
          <img src="/img/consult-1600.webp" alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <div className="finalcta__scrim" aria-hidden="true" />

      <div className="wrap finalcta__inner">
        <div className="finalcta__copy">
          <p className="eyebrow eyebrow--dark" data-reveal="rise-sm">
            <span className="lume lume--dark" style={{ '--lume-w': '30px' }} />
            <span className="t-label">Contact</span>
          </p>

          <h2 className="t-h2 finalcta__h2" data-reveal="rise" style={{ '--d': '80ms' }}>
            Get A Straight Quote On Your Next Job
          </h2>

          <p className="finalcta__sub" data-reveal="rise" style={{ '--d': '160ms' }}>
            Tell us what&rsquo;s going on and we&rsquo;ll get back to you with real options, not
            a sales pitch.
          </p>
        </div>

        <div className="finalcta__panel" data-reveal="rise" style={{ '--d': '240ms' }}>
          <a className="finalcta__tel" href={BIZ.phoneHref}>
            <span className="t-label finalcta__tel-label">Call</span>
            <span className="t-num finalcta__tel-num">{BIZ.phone}</span>
          </a>

          <div className="finalcta__actions">
            <a className="btn btn--primary" href={BIZ.phoneHref}>
              <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
              Call Now
            </a>
            <a className="btn btn--ghost-dark" href={BIZ.smsHref}>
              <MessageSquareText size={15} strokeWidth={2.3} aria-hidden="true" />
              Text Us
            </a>
          </div>

          <a className="finalcta__alt sweep" href="#top">
            <Camera size={14} strokeWidth={2.2} aria-hidden="true" />
            Or send a photo through the form at the top of the page
          </a>

          <p className="finalcta__note">
            No cost, no obligation, and we don&rsquo;t share your info.
          </p>
        </div>
      </div>
    </section>
  );
}
