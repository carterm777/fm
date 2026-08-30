import { Facebook, Instagram, Linkedin, Phone, MessageSquareText, MapPin, ArrowUp } from 'lucide-react';
import { BIZ, FOOTER_SERVICES, FOOTER_LINKS } from '../data/site.js';
import { useReveal, useScrolledPast } from '../hooks/useReveal.js';
import Wordmark from './Wordmark.jsx';

const SOCIAL = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'Instagram', Icon: Instagram },
  { label: 'LinkedIn', Icon: Linkedin },
];

export default function Footer() {
  const ref = useReveal({ threshold: 0.08 });
  const showTop = useScrolledPast(1400);

  return (
    <footer className="footer" id="footer" ref={ref}>
      <div className="rcp-grid footer__grid" aria-hidden="true" />

      <div className="wrap footer__cols">
        <div className="footer__col footer__col--brand" data-reveal="rise-sm">
          <Wordmark tone="dark" size="lg" />
          <p className="footer__mission">
            Licensed electrical and lighting work for homes and businesses across Calgary and the
            surrounding area, from single repairs to full commercial retrofits. Based in
            Chestermere and serving the region since 1989.
          </p>
          <ul className="footer__social">
            {SOCIAL.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#footer" aria-label={label} className="footer__social-link">
                  <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col" data-reveal="rise-sm" style={{ '--d': '90ms' }}>
          <h3 className="footer__h t-label">Our Services</h3>
          <ul className="footer__links">
            {FOOTER_SERVICES.map((s) => (
              <li key={s}>
                <a className="footer__link sweep" href="#services">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col" data-reveal="rise-sm" style={{ '--d': '180ms' }}>
          <h3 className="footer__h t-label">Quick Links</h3>
          <ul className="footer__links">
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <a className="footer__link sweep" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col" data-reveal="rise-sm" style={{ '--d': '270ms' }}>
          <h3 className="footer__h t-label">FM Lighting &amp; Electrical</h3>
          <address className="footer__address">
            <span className="footer__addr-line">
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              <span>
                {BIZ.street}
                <br />
                {BIZ.city}
              </span>
            </span>
            <a className="footer__addr-line footer__link sweep t-num" href={BIZ.phoneHref}>
              <Phone size={14} strokeWidth={2} aria-hidden="true" />
              {BIZ.phone}
            </a>
            <a className="footer__addr-line footer__link sweep" href={BIZ.smsHref}>
              <MessageSquareText size={14} strokeWidth={2} aria-hidden="true" />
              Text us
            </a>
          </address>
        </div>
      </div>

      <div className="wrap footer__base">
        <p className="footer__fine">
          &copy; {new Date().getFullYear()} FM Lighting &amp; Electrical. Licensed and insured in
          Alberta.
        </p>
        <p className="footer__fine footer__fine--demo">
          Redesign concept — reviews shown are placeholders, not live Google reviews.
        </p>
      </div>

      <a
        href="#top"
        className={`totop${showTop ? ' is-visible' : ''}`}
        aria-label="Back to top"
      >
        <ArrowUp size={16} strokeWidth={2.4} aria-hidden="true" />
      </a>
    </footer>
  );
}
