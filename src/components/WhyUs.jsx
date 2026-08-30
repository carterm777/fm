import { Wrench, Zap, Building2, MessageSquare } from 'lucide-react';
import { REASONS } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

const ICONS = { Wrench, Zap, Building2, MessageSquare };

export default function WhyUs() {
  const ref = useReveal();

  return (
    <section className="sec why" id="why" ref={ref}>
      <div className="why__texture" aria-hidden="true" />

      <div className="wrap rail-grid">
        <div className="rail" data-reveal="left">
          <p className="eyebrow">
            <span className="lume" style={{ '--lume-w': '30px' }} />
            <span className="t-label">Why Us</span>
          </p>
        </div>

        <div className="why__body">
          <h2 className="t-h2 why__h2" data-reveal="clip">
            Why Customers Choose Us
          </h2>

          <ul className="why__list">
            {REASONS.map((r, i) => {
              const Icon = ICONS[r.icon];
              return (
                <li
                  className="why__item"
                  key={r.title}
                  data-reveal="rise"
                  style={{ '--d': `${140 + i * 110}ms` }}
                >
                  <span className="why__rule" aria-hidden="true" />
                  <span className="why__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <h3 className="t-h3 why__title">{r.title}</h3>
                  <p className="why__body-text">{r.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
