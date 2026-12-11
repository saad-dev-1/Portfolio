import { useEffect } from 'react';

/**
 * Fade-up on scroll for every section after the hero: headings, text and
 * cards rise into place as they come into view, cards in a grid one after
 * another. Elements Framer Motion already animates (inline opacity) are left
 * to it.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = [];
    const add = (el, delay) => {
      if (!(el instanceof HTMLElement) || el.style.opacity !== '' || el.dataset.reveal === 'off') return;
      el.classList.add('reveal');
      el.style.transitionDelay = `${delay}ms`;
      targets.push(el);
    };

    document.querySelectorAll('main > section:not(#home), main > div, footer').forEach((section) => {
      const container = section.querySelector('.max-w-7xl') || section;
      Array.from(container.children).forEach((child, i) => {
        const grid = /\bgrid\b/.test(child.className) || child.classList.contains('space-y-24');
        if (grid && child.children.length > 1) {
          Array.from(child.children).forEach((card, j) => add(card, Math.min(j * 90, 450)));
        } else {
          add(child, Math.min(i * 80, 240));
        }
      });
    });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('reveal-in');
        io.unobserve(el);
        // Afterwards the element gets its own transitions (hover) back.
        const delay = parseInt(el.style.transitionDelay, 10) || 0;
        setTimeout(() => {
          el.classList.remove('reveal', 'reveal-in');
          el.style.transitionDelay = '';
        }, 900 + delay);
      }),
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
