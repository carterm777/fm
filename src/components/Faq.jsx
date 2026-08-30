import { useState } from 'react';
import { Plus, Phone } from 'lucide-react';
import { FAQS, BIZ } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';

function Row({ item, index, open, onToggle }) {
  const id = `faq-panel-${index}`;
  const btnId = `faq-btn-${index}`;

  return (
    <li className={`faq__row${open ? ' is-open' : ''}`} data-reveal="rise-sm" style={{ '--d': `${index * 80}ms` }}>
      <h3 className="faq__q">
        <button
          type="button"
          id={btnId}
          className="faq__trigger"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span className="faq__q-text">{item.q}</span>
          <span className="faq__mark" aria-hidden="true">
            <Plus size={17} strokeWidth={2.2} />
          </span>
        </button>
      </h3>

      {/* Height transition via grid-template-rows: no JS measurement, and it
          stays correct when the answer reflows at a different width. */}
      <div className="faq__panel" id={id} role="region" aria-labelledby={btnId}>
        <div className="faq__panel-inner">
          <p>{item.a}</p>
        </div>
      </div>
    </li>
  );
}

export default function Faq() {
  const ref = useReveal();
  // The first answer starts open — the section's own claim is straight answers.
  const [open, setOpen] = useState(0);

  return (
    <section className="sec faq" id="faq" ref={ref}>
      <div className="wrap rail-grid">
        <div className="rail" data-reveal="left">
          <p className="eyebrow">
            <span className="lume" style={{ '--lume-w': '30px' }} />
            <span className="t-label">FAQ</span>
          </p>
        </div>

        <div className="faq__body">
          <div className="faq__main">
            <h2 className="t-h2 faq__h2" data-reveal="clip">
              Questions We Get Asked
            </h2>

            <ul className="faq__list">
              {FAQS.map((item, i) => (
                <Row
                  key={item.q}
                  item={item}
                  index={i}
                  open={open === i}
                  onToggle={() => setOpen(open === i ? -1 : i)}
                />
              ))}
            </ul>
          </div>

          <aside className="faq__aside" data-reveal="rise" style={{ '--d': '200ms' }}>
            <h3 className="faq__aside-h">Not On The List?</h3>
            <p className="faq__aside-p">
              Ask a Master Electrician directly. No call centre, no quote form to fill in first.
            </p>
            <a className="btn btn--ghost-light faq__aside-btn" href={BIZ.phoneHref}>
              <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
              {BIZ.phone}
            </a>
            <p className="faq__aside-note t-micro">
              Mon&ndash;Fri, regular business hours. We&rsquo;ll tell you if it&rsquo;s something
              you can sort out yourself.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
