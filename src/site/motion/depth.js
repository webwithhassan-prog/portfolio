// Parts follow the mouse a little, near ones more than far ones. Mouse only.
import { gsap } from 'gsap';

export function depth(scene, boxes) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const movers = boxes.map((box, i) => ({
    x: gsap.quickTo(box, 'x', { duration: 0.9, ease: 'power3.out' }),
    y: gsap.quickTo(box, 'y', { duration: 0.9, ease: 'power3.out' }),
    reach: gsap.utils.mapRange(0, Math.max(1, boxes.length - 1), 34, 8, i),
  }));
  const move = (e) => {
    const right = e.clientX / window.innerWidth - 0.5;
    const down = e.clientY / window.innerHeight - 0.5;
    movers.forEach((m) => { m.x(right * m.reach); m.y(down * m.reach); });
  };
  scene.addEventListener('pointermove', move);
  return () => scene.removeEventListener('pointermove', move);
}
