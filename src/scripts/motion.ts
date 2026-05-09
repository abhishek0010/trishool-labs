// Motion language for trishoollabs.com
// Restrained, premium. Hero entrance handled by CSS keyframes; this script handles
// scroll-triggered reveals + numeral count-ups + hover micro-interactions.

import { animate, inView, stagger } from 'motion';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setStyle = (el: Element, prop: string, value: string) => {
  (el as HTMLElement | SVGElement).style.setProperty(prop, value);
};

if (reduceMotion) {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
} else {
  // === Reveal-on-scroll via vanilla IntersectionObserver ===
  // Fires reliably for elements already in viewport at script load (Motion's inView doesn't always)
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // === Pillar numerals: count-up from 00 to target value ===
  document.querySelectorAll('.pillar-num').forEach((el) => {
    const target = parseInt((el.textContent || '0').trim(), 10);
    if (isNaN(target)) return;
    el.textContent = '00';
    inView(el, () => {
      const startTime = performance.now();
      const duration = 1200;
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 5);
        const value = Math.round(target * eased);
        el.textContent = ('0' + value).slice(-2);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });

  // === Footer strip — staggered word reveal ===
  const footerWords = document.querySelectorAll('.footer-strip > span:not(.dot)');
  const footerStrip = document.querySelector('.footer-strip');
  if (footerWords.length && footerStrip) {
    footerWords.forEach((el) => {
      setStyle(el, 'opacity', '0');
      setStyle(el, 'transform', 'translateY(8px)');
    });
    inView(footerStrip, () => {
      animate(
        footerWords as unknown as NodeListOf<HTMLElement>,
        { opacity: 1, transform: 'translateY(0px)' },
        { duration: 0.8, delay: stagger(0.12), ease: [0.16, 1, 0.3, 1] }
      );
    });
  }
}

// === CTA hover — saffron glow ===
document.addEventListener('mouseover', (e) => {
  const target = e.target as HTMLElement;
  if (target.matches && target.matches('.btn-primary, .nav-cta')) {
    target.style.boxShadow =
      '0 0 0 3px oklch(67% 0.16 50 / 0.25), 0 8px 24px -8px oklch(67% 0.16 50 / 0.45)';
  }
});

document.addEventListener('mouseout', (e) => {
  const target = e.target as HTMLElement;
  if (target.matches && target.matches('.btn-primary, .nav-cta')) {
    target.style.boxShadow = '';
  }
});

export {};
