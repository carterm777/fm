import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal. Watches a section root and flips data-shown on every
 * [data-reveal] descendant once the section enters view. Fires once per element.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const { threshold = 0.14, rootMargin = '0px 0px -8% 0px' } = options;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = root.matches?.('[data-reveal]')
      ? [root, ...root.querySelectorAll('[data-reveal]')]
      : [...root.querySelectorAll('[data-reveal]')];

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-shown', 'true'));
      return;
    }

    const show = () => targets.forEach((el) => el.setAttribute('data-shown', 'true'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show();
            io.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );

    io.observe(root);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}

/** Reveals on mount rather than on scroll — for above-the-fold content. */
export function useLoadReveal(delay = 60) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const id = window.setTimeout(() => {
      const targets = [...root.querySelectorAll('[data-reveal], .word-reveal')];
      targets.forEach((el) => el.setAttribute('data-shown', 'true'));
    }, delay);
    return () => window.clearTimeout(id);
  }, [delay]);

  return ref;
}

/** True once the window has scrolled past `y` pixels. */
export function useScrolledPast(y = 40) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > y);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [y]);

  return past;
}

/**
 * Magnetic hover — the button drifts a few pixels toward the cursor inside its
 * own bounds. Used once on the page, on the hero's primary call button.
 * Skipped entirely for coarse pointers and reduced-motion users.
 */
export function useMagnetic(strength = 5) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.setProperty('--mx', `${(dx * strength).toFixed(2)}px`);
      el.style.setProperty('--my', `${(dy * strength).toFixed(2)}px`);
    };

    const reset = () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', reset);
    };
  }, [strength]);

  return ref;
}

/**
 * Cursor-reactive glow. A soft radial light tracks the pointer inside the
 * element's own bounds. Used exactly once on this page — on the photo-diagnosis
 * panel — because the technique wears thin fast when it's everywhere.
 */
export function useCursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const enter = () => el.style.setProperty('--ga', '1');
    const leave = () => el.style.setProperty('--ga', '0');

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return ref;
}

/**
 * Layered parallax drift, scroll-linked. Writes a 0..1 progress value for the
 * element's pass through the viewport; the CSS decides what moves and by how
 * much. Desktop and full-motion only — mobile gets the static composition.
 */
export function useParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 900px)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const span = window.innerHeight + r.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / span));
      el.style.setProperty('--p', (p - 0.5).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return ref;
}
