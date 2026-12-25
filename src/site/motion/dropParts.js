// Hero parts drop in from above and land in their CSS places. When the visitor
// moves on they fall further down, and next time they drop in from above again.
import { gsap } from 'gsap';
import { halt } from './halt';

export function dropIn(boxes, { delay = 0 } = {}) {
  halt(boxes);
  gsap.set(boxes, { y: () => -window.innerHeight * 0.95, rotation: (i) => (i % 2 ? 140 : -140), autoAlpha: 1 });
  return gsap.to(boxes, { y: 0, rotation: 0, duration: 1.3, delay, stagger: 0.12, ease: 'back.out(1.15)' });
}

export function fallAway(boxes) {
  halt(boxes);
  return gsap.to(boxes, {
    y: () => window.innerHeight * 0.9,
    rotation: (i) => (i % 2 ? -50 : 50),
    autoAlpha: 0,
    duration: 0.8,
    stagger: 0.04,
    ease: 'power2.in',
  });
}
