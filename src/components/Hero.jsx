import { Phone, ArrowDown } from 'lucide-react';
import { BIZ } from '../data/site.js';
import { useLoadReveal, useMagnetic } from '../hooks/useReveal.js';
import PhotoDiagnosis from './PhotoDiagnosis.jsx';
import ReviewsStrip from './ReviewsStrip.jsx';

const H1 = 'Certified Master Electricians Serving Calgary AB Since 1989';

export default function Hero() {
  const ref = useLoadReveal(80);
  const magnetRef = useMagnetic(5);
  const words = H1.split(' ');

  return (
    <section className="hero" id="top" ref={ref}>
      {/* Layer 1 — the environment: real retrofit work, held back by a scrim */}
      <div className="hero__bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 760px)" srcSet="/img/hero-retrofit-760.webp" />
          <source media="(max-width: 1280px)" srcSet="/img/hero-retrofit-1200.webp" />
          <img src="/img/hero-retrofit-1800.webp" alt="" fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      {/* Layer 2 — the reflected-ceiling-plan grid, with light spilling into it */}
      <div className="rcp-grid hero__grid" aria-hidden="true" />
      <div className="hero__spill" aria-hidden="true" />

      {/* Layer 3 — content */}
      <div className="wrap hero__inner">
        <div className="hero__cols">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--dark hero__eyebrow" data-reveal="rise-sm">
              <span className="lume lume--dark" style={{ '--lume-w': '34px' }} />
              <span className="t-label">Calgary &amp; Chestermere · Est. 1989</span>
            </p>

            <h1 className="t-h1 hero__h1 word-reveal">
              {words.map((w, i) => (
                <span key={`${w}-${i}`} style={{ '--d': `${180 + i * 72}ms` }}>
                  {w}
                  {i < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>

            <div className="hero__lower" data-reveal="rise" style={{ '--d': '760ms' }}>
              <p className="hero__sub">
                Licensed and insured electricians and lighting specialists handling everything
                from single-fixture repairs to full commercial retrofits across the city.
              </p>

              <div className="hero__actions">
                <a className="btn btn--primary hero__call" href={BIZ.phoneHref} ref={magnetRef}>
                  <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                  Call {BIZ.phone}
                </a>
                <a className="btn btn--ghost-dark" href="#services">
                  See Our Services
                  <ArrowDown size={15} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero__widget">
            <PhotoDiagnosis />
          </div>
        </div>

        <ReviewsStrip />
      </div>
    </section>
  );
}
