import { useEffect } from 'react';

// What slides in. Book and author pages aren't listed, so they stay still.
const SLIDES_IN = [
  '.trio img', '.welcome h2', '.welcome .lead', '.inset > *', '.featured-top > *', '.highlights article', '.older',
  '.gallery h2', '.gallery a', '.school', '.cards:not(.swirl) .card', '.about h2', '.about .button',
].join();

/**
 * Slides parts of the page in the first time they're scrolled to. Its speed and distance are in styles.css.
 * Anything already on screen, or any visitor who asks for less motion, sees the page as normal.
 */
export function useSlideIn(pathname: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
        const element = target as HTMLElement;
        element.style.setProperty('--slide-order', String(i)); // one after another across a row
        element.dataset.slide = 'in';
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    const waiting = [...document.querySelectorAll<HTMLElement>(SLIDES_IN)]
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    waiting.forEach((element) => {
      element.dataset.slide = 'waiting';
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      waiting.forEach((element) => delete element.dataset.slide);
    };
  }, [pathname]);
}
