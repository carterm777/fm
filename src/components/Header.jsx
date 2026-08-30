import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { BIZ, NAV } from '../data/site.js';
import { useScrolledPast } from '../hooks/useReveal.js';
import Wordmark from './Wordmark.jsx';

function NavItem({ item }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);

  const hasMenu = Boolean(item.items?.length);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  if (!hasMenu) {
    return (
      <li className="nav__item">
        <a className="nav__link sweep" href={item.href}>
          {item.label}
        </a>
      </li>
    );
  }

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 130);
  };

  // 14 service sub-items need columns; 9 areas read better in two.
  const cols = item.items.length > 10 ? 3 : 2;

  return (
    <li
      className="nav__item nav__item--has-menu"
      ref={wrapRef}
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a
        className="nav__link nav__link--menu sweep"
        href={item.href}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <ChevronDown size={13} strokeWidth={2.4} className="nav__chev" aria-hidden="true" />
      </a>

      <div className={`megamenu${open ? ' is-open' : ''}`} data-cols={cols}>
        <div className="megamenu__inner">
          <p className="megamenu__label t-label">{item.label}</p>
          <ul className="megamenu__list" style={{ '--cols': cols }}>
            {item.items.map((sub, i) => (
              <li key={sub} style={{ '--i': i }}>
                <a href={item.href} className="megamenu__link">
                  <span className="megamenu__tick" aria-hidden="true" />
                  {sub}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function Header() {
  const condensed = useScrolledPast(56);

  return (
    <header className={`site-header${condensed ? ' is-condensed' : ''}`}>
      {/* Utility rail — collapses away on scroll so the nav condenses to a bar. */}
      <div className="utilbar">
        <div className="wrap utilbar__inner">
          <a className="utilbar__item sweep" href={BIZ.phoneHref}>
            <Phone size={13} strokeWidth={2.2} aria-hidden="true" />
            <span className="t-num">{BIZ.phone}</span>
          </a>
          <span className="utilbar__sep" aria-hidden="true" />
          <a className="utilbar__item sweep" href={`mailto:${BIZ.email}`}>
            <Mail size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>{BIZ.email}</span>
          </a>
          <span className="utilbar__sep" aria-hidden="true" />
          <span className="utilbar__item utilbar__item--static">
            <MapPin size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>{BIZ.cityShort}</span>
          </span>
        </div>
      </div>

      <div className="navbar">
        <div className="wrap navbar__inner">
          <Wordmark tone="dark" />

          <nav className="nav" aria-label="Primary">
            <ul className="nav__list">
              {NAV.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </ul>
          </nav>

          <a className="btn btn--primary navbar__cta" href={BIZ.phoneHref}>
            <Phone size={15} strokeWidth={2.4} aria-hidden="true" />
            <span className="navbar__cta-label">Call {BIZ.phone}</span>
            <span className="navbar__cta-label--short">Call Now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
