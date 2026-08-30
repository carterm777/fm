import {
  Lightbulb,
  CircuitBoard,
  LampCeiling,
  CalendarCheck,
  Signpost,
  Truck,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, SPOTLIGHT, BIZ } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

const ICONS = { Lightbulb, CircuitBoard, LampCeiling, CalendarCheck, Signpost, Truck };

export default function Services() {
  const ref = useReveal();
  const SpotIcon = ICONS[SPOTLIGHT.icon];

  return (
    <section className="sec services" id="services" ref={ref}>
      <div className="wrap rail-grid">
        <div className="rail" data-reveal="left">
          <p className="eyebrow">
            <span className="lume" style={{ '--lume-w': '30px' }} />
            <span className="t-label">Services</span>
          </p>
        </div>

        <div>
          <h2 className="t-h2 services__h2" data-reveal="clip">
            Core Services
          </h2>

          {/* Spotlight — LED retrofit is the flagship, so it gets the photo,
              the scale, and the bleed. The rest sit in a disciplined list. */}
          <article className="spot">
            <figure className="spot__media" data-reveal="settle" style={{ '--d': '120ms' }}>
              <picture>
                <source media="(max-width: 900px)" srcSet="/img/led-retrofit-800.webp" />
                <img
                  src="/img/led-retrofit-1400.webp"
                  alt="Linear LED fixtures running the length of a finished commercial office ceiling"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>

            {/* Three beats, not one block: the naming, then the explanation,
                then the ask. */}
            <div className="spot__copy">
              <div data-reveal="rise" style={{ '--d': '240ms' }}>
                <p className="spot__flag t-label">
                  <SpotIcon size={13} strokeWidth={2.2} aria-hidden="true" />
                  Most Requested
                </p>
                <h3 className="spot__title">{SPOTLIGHT.title}</h3>
              </div>

              <div data-reveal="rise" style={{ '--d': '380ms' }}>
                <p className="spot__lead">{SPOTLIGHT.body}</p>
                <p className="spot__detail">{SPOTLIGHT.detail}</p>
              </div>

              <a
                className="spot__link sweep"
                href={BIZ.phoneHref}
                data-reveal="rise-sm"
                style={{ '--d': '520ms' }}
              >
                Ask what a retrofit would cost
                <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
              </a>
            </div>
          </article>

          <ul className="svc__list">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <li
                  className="svc"
                  key={s.title}
                  data-reveal="rise"
                  style={{ '--d': `${120 + i * 90}ms` }}
                >
                  <span className="svc__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className="t-h3 svc__title">{s.title}</h3>
                  <p className="svc__body">{s.body}</p>
                </li>
              );
            })}

            {/* The grid's sixth cell. Not filler — the trade list runs longer
                than five, and this is where the rest of it gets named. */}
            <li className="svc svc--more" data-reveal="rise" style={{ '--d': '570ms' }}>
              <h3 className="t-h3 svc__title svc--more__title">The Rest Of The List</h3>
              <p className="svc__body svc--more__body">
                Lighting consultation, relamping, ballast and fixture repair, interior lighting,
                sign replacement, and scheduled maintenance contracts.
              </p>
              <a className="svc--more__link sweep" href={BIZ.phoneHref}>
                Ask about your job
                <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
