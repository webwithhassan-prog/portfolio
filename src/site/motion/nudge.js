// Brush past a card with the mouse, or tap it, and it swings away like a card
// on a string, then springs back.
import { gsap } from 'gsap';

const clamp = gsap.utils.clamp;

export function nudge(card, e) {
  const box = card.getBoundingClientRect();
  const side = (e.clientX - box.left) / box.width - 0.5;
  const push = (v) => clamp(-26, 26, v * 1.4);
  gsap.killTweensOf(card);
  gsap.timeline()
    .to(card, { x: push(e.movementX), y: push(e.movementY || -6), rotation: clamp(-9, 9, side * -14), duration: 0.16, ease: 'power2.out' })
    .to(card, { x: 0, y: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.45)' });
}
