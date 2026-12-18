import { useEffect } from 'react';

/**
 * Staggered scroll-reveal. Marks content blocks as pending (hidden + offset),
 * then plays a rise animation once they enter the viewport.
 * Uses animation (not transition) with backwards fill so hover transforms keep working.
 */
export function useScrollReveal(dep: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const targets: HTMLElement[] = [];
    const add = (el: Element | null, i: number) => {
      if (!el || el.classList.contains('reveal-done')) return;
      const node = el as HTMLElement;
      node.style.setProperty('--reveal-delay', `${Math.min(i, 8) * 70}ms`);
      node.classList.add('reveal-pending');
      targets.push(node);
    };

    // Hero stage + spec strip, staggered on load
    document
      .querySelectorAll('#top > div.relative > div > *')
      .forEach((el, i) => add(el, i));

    // Other sections: each top-level block; grids reveal card by card
    document.querySelectorAll('main > section:not(#top) > div:not([aria-hidden])').forEach((container) => {
      Array.from(container.children).forEach((child, ci) => {
        const grid = child.matches('.grid') ? child : child.querySelector(':scope > .grid');
        if (grid && grid.children.length > 1 && grid.children.length <= 12) {
          Array.from(grid.children).forEach((card, i) => add(card, i));
        } else {
          add(child, ci === 0 ? 0 : 1);
        }
      });
    });

    // Apps page cards
    document.querySelectorAll('main article, [data-reveal]').forEach((el, i) => add(el, i % 4));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.remove('reveal-pending');
          el.classList.add('reveal-in', 'reveal-done');
          io.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      targets.forEach((el) => {
        if (!el.classList.contains('reveal-done')) el.classList.remove('reveal-pending');
      });
    };
  }, [dep]);
}
