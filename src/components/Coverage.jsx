import { MapPin } from 'lucide-react';
import { AREAS, BIZ } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

export default function Coverage() {
  const ref = useReveal();

  return (
    <section className="sec coverage" id="coverage" ref={ref}>
      <div className="wrap rail-grid">
        <div className="rail" data-reveal="left">
          <p className="eyebrow">
            <span className="lume" style={{ '--lume-w': '30px' }} />
            <span className="t-label">Coverage</span>
          </p>
        </div>

        <div className="coverage__body">
          <div className="coverage__intro">
            <h2 className="t-h2" data-reveal="clip">
              Where We Work
            </h2>
            <div className="coverage__intro-side">
              <p className="t-lede coverage__lede" data-reveal="rise" style={{ '--d': '120ms' }}>
                Based in Chestermere and working across Calgary and the surrounding communities,
                from downtown high-rises to properties outside the city limits.
              </p>
              <p className="coverage__count t-label" data-reveal="rise-sm" style={{ '--d': '220ms' }}>
                <span className="t-num">{AREAS.length}</span> communities covered
              </p>
            </div>
          </div>

          <div className="coverage__split">
            {/* Framed photo insert — the mat and the drawn frame are the section's
                only ornament, so the list beside it can stay purely utilitarian. */}
            <figure className="coverage__figure" data-reveal="settle">
              <div className="coverage__frame" aria-hidden="true" />
              <picture>
                <source media="(max-width: 900px)" srcSet="/img/calgary-700.webp" />
                <img
                  src="/img/calgary-1200.webp"
                  alt="Calgary residential streets with the downtown skyline on the horizon"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="coverage__cap t-label">
                Calgary &amp; surrounding communities
              </figcaption>
            </figure>

            <div className="coverage__panel">
              <h3 className="coverage__panel-h t-label">Service Areas</h3>
              <ul className="coverage__areas">
                {AREAS.map((a, i) => (
                  <li key={a} data-reveal="rise-sm" style={{ '--d': `${140 + i * 55}ms` }}>
                    <span className="coverage__area">
                      <MapPin size={13} strokeWidth={2.1} aria-hidden="true" />
                      {a}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="coverage__base t-micro" data-reveal="rise-sm" style={{ '--d': '660ms' }}>
                Shop and dispatch: {BIZ.street}, {BIZ.city}. Outside this list? Call{' '}
                <a className="coverage__tel sweep t-num" href={BIZ.phoneHref}>
                  {BIZ.phone}
                </a>{' '}
                and we&rsquo;ll tell you straight whether we cover it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
