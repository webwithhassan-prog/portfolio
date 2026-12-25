// The room never changes, only its sunlight: it takes the colour of the
// project, and a gust of wind moves the branch outside the window, then settles.
import { gsap } from 'gsap';

export function sunlight(sun, colour) {
  gsap.to(sun, { backgroundColor: colour, duration: 1.2, ease: 'power1.inOut', overwrite: 'auto' });
}

export function gust(sun) {
  gsap.killTweensOf(sun, 'x,skewX');
  gsap.to(sun, {
    keyframes: [
      { x: 14, skewX: 0.9, duration: 0.9, ease: 'sine.out' },
      { x: -7, skewX: -0.5, duration: 1.3, ease: 'sine.inOut' },
      { x: 0, skewX: 0, duration: 1.8, ease: 'sine.inOut' },
    ],
  });
}
