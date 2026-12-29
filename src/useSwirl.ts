import { useEffect, useRef } from 'react';
import { useNavigationType } from 'react-router';

// How the storm blows. Times are in milliseconds, turns are trips around the eye of the storm.
const FLIGHT = 1400; // how long each cover is in the air
const STAGGER = 500; // the last cover takes off this long after the first
const STORM_SIZE = 6; // the most covers in the storm. Any others blow in when they're scrolled to
const LONGEST_WAIT = 1000; // for pictures to load before starting without them
const STEPS = 30; // points along each path

const between = (low: number, high: number) => low + Math.random() * (high - low);

/** Circles a cover around the middle of the screen, then lets it fly to its place, which may be further down the page. */
function blowIn(cover: HTMLElement, delay: number, gust: boolean) {
  const box = cover.getBoundingClientRect();
  const toEyeX = window.innerWidth / 2 - (box.left + box.width / 2);
  const toEyeY = window.innerHeight / 2 - (box.top + box.height / 2);
  const wide = window.innerWidth * between(0.25, 0.45);
  const tall = window.innerHeight * between(0.2, 0.36); // flatter than it's wide, like looking across a storm
  const start = Math.random() * 2 * Math.PI;
  const turns = gust ? 0.4 : between(1, 1.5);
  const spin = (gust ? between(40, 120) : between(200, 480)) * (Math.random() < 0.5 ? -1 : 1);

  const path = Array.from({ length: STEPS + 1 }, (_, step): Keyframe => {
    const time = step / STEPS;
    const pull = 0.5 + Math.cos(Math.PI * time ** 1.4) / 2; // how firmly the storm holds on: 1 at first, 0 on landing
    const angle = start + turns * 2 * Math.PI * time;
    const x = (toEyeX + Math.cos(angle) * wide) * pull;
    const y = (toEyeY + Math.sin(angle) * tall) * pull;
    return {
      transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(spin * pull).toFixed(1)}deg) scale(${(1 - 0.55 * pull).toFixed(3)})`,
      opacity: Math.min(1, time * 6),
    };
  });
  return cover.animate(path, { duration: gust ? FLIGHT * 0.7 : FLIGHT, delay, fill: 'backwards' });
}

/**
 * Swirls the covers on lists of books into place, as if caught in a storm.
 * The links themselves never move, so they work straight away. It's skipped when going back to a list, and for any
 * visitor who asks for less motion.
 */
export function useSwirl(pathname: string) {
  const firstPage = useRef<string | null>(pathname);
  const goingBack = useNavigationType() === 'POP';

  useEffect(() => {
    if (firstPage.current !== pathname) firstPage.current = null;
    const skip = goingBack && firstPage.current === null;
    const cards = [...document.querySelectorAll<HTMLElement>('.swirl .card')];
    const still = skip || !cards.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) cards.forEach((card) => { card.dataset.swirl = 'waiting'; });
    document.documentElement.classList.remove('storm-coming'); // index.html hid the covers until now
    if (still) return;

    let stopped = false;
    const flights: Animation[] = [];
    const coverOf = (card: HTMLElement) => card.querySelector<HTMLElement>('.cover')!;
    const land = (card: HTMLElement, delay: number, gust: boolean) => {
      card.style.setProperty('--swirl-delay', `${delay}ms`);
      card.dataset.swirl = 'in';
      flights.push(blowIn(coverOf(card), delay, gust));
    };

    const scrolledTo = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
        land(target as HTMLElement, i * 110, true);
        scrolledTo.unobserve(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    const storm = cards.slice(0, STORM_SIZE);
    const loaded = storm.map(coverOf).map((cover) => {
      if (!(cover instanceof HTMLImageElement)) return null;
      cover.loading = 'eager'; // needed now, even if its place is off the screen
      return cover.decode().catch(() => {});
    });
    Promise.race([Promise.all(loaded), new Promise((done) => { setTimeout(done, LONGEST_WAIT); })]).then(() => {
      if (stopped) return;
      const order = storm.map((card) => ({ card, luck: Math.random() })).sort((a, b) => a.luck - b.luck);
      order.forEach(({ card }, i) => land(card, (i / Math.max(1, order.length - 1)) * STAGGER, false));
      cards.slice(STORM_SIZE).forEach((card) => scrolledTo.observe(card));
    });

    return () => {
      stopped = true;
      scrolledTo.disconnect();
      flights.forEach((flight) => flight.cancel());
      cards.forEach((card) => { delete card.dataset.swirl; card.style.removeProperty('--swirl-delay'); });
    };
  }, [pathname]); // goingBack only changes along with the page
}
