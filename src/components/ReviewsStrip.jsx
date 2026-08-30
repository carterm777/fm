import { Star } from 'lucide-react';
import { REVIEWS } from '../data/site.js';

function Stars() {
  return (
    <span className="rev__stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={11} strokeWidth={0} fill="currentColor" />
      ))}
    </span>
  );
}

function GoogleG({ size = 13 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.86-.08-1.5-.24-2.16H12v3.92h6.6c-.13 1.08-.85 2.7-2.44 3.8l-.02.15 3.54 2.74.25.02c2.25-2.08 3.57-5.15 3.57-8.47Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.78-2.93c-1 .7-2.37 1.19-4.15 1.19-3.17 0-5.87-2.09-6.83-4.98l-.14.01-3.68 2.85-.05.14C3.27 21.3 7.32 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.17 14.38A7.4 7.4 0 0 1 4.77 12c0-.83.15-1.63.39-2.38l-.01-.16-3.73-2.9-.12.06A12 12 0 0 0 0 12c0 1.94.47 3.77 1.3 5.38l3.87-3Z"
      />
      <path
        fill="#EB4335"
        d="M12 4.64c2.25 0 3.77.97 4.63 1.79l3.38-3.3C17.94 1.19 15.24 0 12 0 7.32 0 3.27 2.7 1.3 6.62l3.86 3A7.17 7.17 0 0 1 12 4.64Z"
      />
    </svg>
  );
}

export default function ReviewsStrip() {
  return (
    <aside className="rev" aria-label="Customer reviews" data-reveal="rise-sm" style={{ '--d': '760ms' }}>
      <div className="rev__head">
        <span className="rev__badge">
          <GoogleG />
          <span className="rev__score t-num">5.0</span>
          <Stars />
          <span className="rev__count">5 reviews</span>
        </span>
        <span className="rev__placeholder t-label">
          Placeholder — replace with live Google Business Profile reviews before launch
        </span>
      </div>

      <ul className="rev__list">
        {REVIEWS.map((r, i) => (
          <li className="rev__card" key={r.name} style={{ '--i': i }}>
            <Stars />
            <p className="rev__quote">&ldquo;{r.quote}&rdquo;</p>
            <p className="rev__name">
              {r.name}
              <span className="rev__focus"> · {r.focus}</span>
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
