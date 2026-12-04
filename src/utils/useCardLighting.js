import { useEffect } from 'react';

const CARD_SELECTOR = [
  '.highlight-card',
  '.stat-item',
  '.education-card',
  '.skill-item-card',
  '.project-card',
  '.github-panel',
  '.experience-card',
  '.cert-yt-card',
  '.contact-info-panel',
  '.contact-form',
  '.detail-page-nav-btn',
].join(', ');

const NEON_PALETTES = [
  'cyan',
  'violet',
  'emerald',
  'magenta',
  'amber',
  'blue',
];

export function useCardLighting(routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const handlePointerMove = (event) => {
      if (prefersReducedMotion) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const card = target.closest(CARD_SELECTOR);
      if (!card || !(card instanceof HTMLElement)) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
    };

    document.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    const observed = new WeakSet();
    let neonIndex = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-scroll-lit');
          } else {
            entry.target.classList.remove('is-scroll-lit');
          }
        });
      },
      {
        rootMargin: '-8% 0px -8% 0px',
        threshold: 0.12,
      }
    );

    const observeCards = () => {
      document.querySelectorAll(CARD_SELECTOR).forEach((card) => {
        if (card instanceof HTMLElement && !card.dataset.neon) {
          card.dataset.neon = NEON_PALETTES[neonIndex % NEON_PALETTES.length];
          neonIndex += 1;
        }
        if (!observed.has(card)) {
          observed.add(card);
          observer.observe(card);
        }
      });
    };

    observeCards();

    const mainEl = document.getElementById('main-content');
    let mutationObserver = null;
    if (mainEl && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        observeCards();
      });
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      observer.disconnect();
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
    };
  }, [routeKey]);
}
