// Press a card and it comes to the front, big enough to read. Press again, or
// press Escape, and it goes back to its place.
import { gsap } from 'gsap';

export function lift(box, scene) {
  const place = box.parentElement.getBoundingClientRect();
  const frame = scene.getBoundingClientRect();
  const width = Math.min(frame.width * 0.46, Math.max(320, frame.width * 0.32));
  const height = (width / place.width) * place.height;
  const scale = Math.min(width, (width * frame.height * 0.92) / height) / place.width;
  gsap.to(box, {
    x: frame.left + frame.width / 2 - (place.left + place.width / 2),
    y: frame.top + frame.height * 0.52 - (place.top + place.height / 2),
    scale: Math.max(1, scale),
    duration: 0.7,
    ease: 'back.out(1.1)',
    overwrite: true,
  });
}

export const putBack = (box) =>
  gsap.to(box, { x: 0, y: 0, scale: 1, duration: 0.55, ease: 'power3.out', overwrite: true });
