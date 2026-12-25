// The main button is a keyboard key: it goes down under the finger and springs
// back up when it is let go.
import { gsap } from 'gsap';

const down = (cap) => gsap.to(cap, { y: 7, duration: 0.08, ease: 'power2.out', overwrite: true });
const up = (cap) => gsap.to(cap, { y: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)', overwrite: true });

export const press = {
  onPointerDown: (e) => down(e.currentTarget.firstElementChild),
  onPointerUp: (e) => up(e.currentTarget.firstElementChild),
  onPointerLeave: (e) => up(e.currentTarget.firstElementChild),
  onKeyDown: (e) => { if (e.key === 'Enter') down(e.currentTarget.firstElementChild); },
  onKeyUp: (e) => up(e.currentTarget.firstElementChild),
  onBlur: (e) => up(e.currentTarget.firstElementChild),
};
