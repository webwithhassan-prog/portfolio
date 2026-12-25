// The new screen opens over the old one: from the bottom, from a circle, from
// the middle, or from the right. Works when it is called again before it ends.
import { gsap } from 'gsap';

const shapes = [
  ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  ['circle(0% at 50% 55%)', 'circle(75% at 50% 55%)'],
  ['inset(0% 50% 0% 50%)', 'inset(0% 0% 0% 0%)'],
  ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
];
let layer = 1;

export function wipe(screens, index, { duration = 1.1, ease = 'power2.inOut' } = {}) {
  const next = screens[index];
  const [from, to] = shapes[index % shapes.length];
  gsap.killTweensOf(next, 'clipPath');
  layer += 1;
  gsap.set(next, { zIndex: layer });
  return gsap.fromTo(next, { clipPath: from }, { clipPath: to, duration, ease });
}
