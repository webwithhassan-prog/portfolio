// The giant word painted on the wall. Letters rise from below one after the
// other, and leave by going on up, so the wall is ready for the next name.
import { gsap } from 'gsap';
import { halt } from './halt';

export function makeWord(word) {
  const letters = [...word.querySelectorAll('[data-letter]')];
  gsap.set(letters, { yPercent: 115 });
  return {
    letters,
    enter(delay = 0) {
      halt(letters);
      gsap.set(letters, { yPercent: 115 });
      gsap.to(letters, { yPercent: 0, duration: 1.1, stagger: 0.06, delay, ease: 'power4.out' });
    },
    leave() {
      halt(letters);
      gsap.to(letters, { yPercent: -115, duration: 0.45, stagger: 0.02, ease: 'power2.in' });
    },
    stop: () => halt(letters),
  };
}
