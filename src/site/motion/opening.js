// The first seconds. The sites fill the whole window and wipe over each other,
// then the picture shrinks into the monitor in the room, the name rises behind
// it, and the parts drop. Any key, tap or scroll hurries it along.
import { gsap } from 'gsap';
import { wipe } from './wipe';
import { dropIn } from './dropParts';

// Blow the monitor up until its glass fills the window.
export function cover(monitor) {
  gsap.set(monitor, { clearProps: 'transform' });
  const box = monitor.getBoundingClientRect();
  const glass = monitor.querySelector('[data-glass]').getBoundingClientRect();
  gsap.set(monitor, {
    transformOrigin: `${glass.left + glass.width / 2 - box.left}px ${glass.top + glass.height / 2 - box.top}px`,
    x: window.innerWidth / 2 - (glass.left + glass.width / 2),
    y: window.innerHeight / 2 - (glass.top + glass.height / 2),
    scale: Math.max(window.innerWidth / glass.width, window.innerHeight / glass.height) * 1.02,
  });
}

export function opening({ monitor, screens, order, letters, parts, late, onDone }) {
  gsap.set(letters, { yPercent: 115 });
  gsap.set(late, { autoAlpha: 0 });

  const film = gsap.timeline({ onComplete: onDone });
  order.forEach((index, i) => {
    film.add(() => { if (screens[index].firstElementChild.complete) wipe(screens, index, { duration: 0.5 }); }, 0.2 + i * 0.25);
  });
  film
    .to(monitor, { x: 0, y: 0, scale: 1, duration: 1.05, ease: 'power3.inOut' }, 1.4)
    .to(letters, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'power4.out' }, 1.85)
    .fromTo(late, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 1.9)
    .add(dropIn(parts), 2);

  const hurry = () => film.timeScale(3);
  const signs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  signs.forEach((s) => window.addEventListener(s, hurry, { once: true, passive: true }));
  return {
    finish: () => film.progress(1),
    stop: () => { signs.forEach((s) => window.removeEventListener(s, hurry)); film.kill(); },
  };
}
