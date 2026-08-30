import { useReveal, useParallax } from '../hooks/useReveal.js';

export default function Story() {
  const ref = useReveal();
  const stackRef = useParallax();

  return (
    <section className="sec story" id="story" ref={ref}>
      <div className="wrap rail-grid">
        <div className="rail" data-reveal="left">
          <p className="eyebrow">
            <span className="lume" style={{ '--lume-w': '30px' }} />
            <span className="t-label">About</span>
          </p>
        </div>

        <div className="story__split">
          {/* Sticky anchor: a two-photo stack that holds while the story scrolls. */}
          <div className="story__aside">
            <div className="story__stack" data-reveal="settle" ref={stackRef}>
              <figure className="story__photo story__photo--main">
                <picture>
                  <source media="(max-width: 900px)" srcSet="/img/crew-650.webp" />
                  <img
                    src="/img/crew-1100.webp"
                    alt="The FM Lighting and Electrical crew standing in front of their service vans"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
              <figure className="story__photo story__photo--inset" data-reveal="rise-sm" style={{ '--d': '260ms' }}>
                <img src="/img/vans-500.webp" alt="Service vans loading out on a winter morning" loading="lazy" decoding="async" />
              </figure>
              <p className="story__stamp t-label">
                Chestermere, AB · <span className="t-num">Est. 1989</span>
              </p>
            </div>
          </div>

          <div className="story__text">
            <h2 className="t-h2 story__h2" data-reveal="clip">
              Our Story
            </h2>

            <p className="story__p" data-reveal="rise" style={{ '--d': '120ms' }}>
              We&rsquo;ve been doing electrical and lighting work in the Calgary area since 1989.
              What started as fixture repairs and small residential jobs grew, over the years,
              into commercial accounts most electricians our size don&rsquo;t take on — an aging
              community building, a busy warehouse, a condo tower managed by a board instead of
              one homeowner.
            </p>

            <p className="story__p" data-reveal="rise" style={{ '--d': '220ms' }}>
              That range shapes how we work. A crew that only takes big commercial contracts
              loses touch with what a homeowner actually needs explained; a crew that only does
              house calls never builds the systems needed to keep a warehouse lit reliably.
              We&rsquo;ve kept both.
            </p>

            <figure className="story__quote" data-reveal="scale" style={{ '--d': '340ms' }}>
              <span className="lume story__quote-lume" style={{ '--lume-w': '46px' }} />
              <blockquote>
                Quote it straight, then get it right the first time — whether the job is one
                flickering fixture or a full building retrofit.
              </blockquote>
            </figure>

            <p className="story__p" data-reveal="rise" style={{ '--d': '160ms' }}>
              Our electricians are certified Master Electricians, licensed and insured, with
              years of hands-on field experience behind them. We&rsquo;re based in Chestermere,
              just outside Calgary, and most of our calls still come from people who found us
              through someone we&rsquo;ve already worked for.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
