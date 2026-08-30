import { Shield, BadgeCheck, History, ThumbsUp } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';

const ICONS = { Shield, BadgeCheck, History, ThumbsUp };

const BADGES = [
  { icon: 'Shield', label: 'Licensed & Insured' },
  { icon: 'BadgeCheck', label: 'Certified Master Electricians' },
  { icon: 'History', label: 'Serving Calgary Since 1989' },
  { icon: 'ThumbsUp', label: 'Job Done Right, Guaranteed' },
];

export default function TrustBadges() {
  const ref = useReveal({ threshold: 0.3 });

  return (
    <section className="badges" aria-label="Credentials" ref={ref}>
      <div className="rcp-grid badges__grid" aria-hidden="true" />
      <div className="wrap">
        <h2 className="sr-only">Our Credentials</h2>
        <ul className="badges__list">
          {BADGES.map((b, i) => {
            const Icon = ICONS[b.icon];
            return (
              <li
                className="badges__item"
                key={b.label}
                data-reveal="scale"
                style={{ '--d': `${i * 95}ms` }}
              >
                <span className="badges__icon" aria-hidden="true">
                  <Icon size={21} strokeWidth={1.75} />
                </span>
                <h3 className="badges__label">{b.label}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
