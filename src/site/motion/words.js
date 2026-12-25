// The text at the bottom changes with the project: the old lines go up and
// away, the new ones come up after them.
import { gsap } from 'gsap';
import { halt } from './halt';

export function swapText(blocks, next) {
  blocks.forEach((block, i) => {
    halt(block.children);
    if (i === next) {
      gsap.set(block, { autoAlpha: 1 });
      gsap.fromTo(block.children, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.18, stagger: 0.07, ease: 'power3.out' });
    } else {
      gsap.to(block.children, { y: -18, autoAlpha: 0, duration: 0.22, ease: 'power2.in' });
    }
  });
}
