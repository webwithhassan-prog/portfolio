// The giant name at the very end. Its letters swell under the pointer or a
// finger, like something soft, and settle again. Point at a project above it and
// the name rolls away for the name of that project.
import { gsap } from 'gsap';
import { makeWord } from './word';

const THIN = 300;
const THICK = 820;

export function makeSign(sign) {
  const words = [...sign.querySelectorAll('[data-word]')].map(makeWord);
  const { letters } = words[0];
  sign.dataset.ready = '';
  let now = null;
  let spots = null;
  let waiting;

  const weigh = letters.map((letter) => {
    const soft = { weight: THIN };
    return gsap.quickTo(soft, 'weight', { duration: 0.65, ease: 'power3', onUpdate: () => { letter.style.fontWeight = Math.round(soft.weight); } });
  });
  // Where the thin letters stand. Swollen ones push each other, so this is only read at rest.
  const read = () => {
    const from = sign.getBoundingClientRect();
    spots = letters.map((letter) => {
      const r = letter.parentElement.getBoundingClientRect();
      return [r.left - from.left + r.width / 2, r.top - from.top + r.height / 2];
    });
  };
  const swell = (x, y) => {
    if (!spots) read();
    const reach = parseFloat(getComputedStyle(letters[0]).fontSize) * 0.95;
    spots.forEach(([a, b], i) => weigh[i](THIN + (THICK - THIN) * Math.exp(-(((x - a) ** 2 + ((y ?? b) - b) ** 2) / reach ** 2))));
  };
  const settle = () => weigh.forEach((to) => to(THIN));

  const move = (e) => {
    if (now !== 0) return;
    wave.kill();
    const r = sign.getBoundingClientRect();
    swell(e.clientX - r.left, e.clientY - r.top);
  };
  const resized = () => { settle(); spots = null; };
  sign.addEventListener('pointermove', move);
  sign.addEventListener('pointerdown', move);
  const over = ['pointerleave', 'pointerup', 'pointercancel'];
  over.forEach((name) => sign.addEventListener(name, settle));
  window.addEventListener('resize', resized);

  // The first time it is seen: the letters rise, and one wave runs through them.
  const place = { x: 0 };
  const wave = gsap.timeline({ paused: true })
    .fromTo(place, { x: -0.15 }, { x: 1.15, duration: 1.5, ease: 'sine.inOut', onUpdate: () => swell(place.x * sign.clientWidth) }, 0.8)
    .call(settle);
  const watch = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    watch.disconnect();
    if (now === null) { now = 0; words[0].enter(); wave.play(); }
  }, { threshold: 0.35 });
  watch.observe(sign);

  return {
    // 0 = the name itself, 1 and up = the projects, in the order of the list.
    show(next) {
      clearTimeout(waiting);
      waiting = setTimeout(() => { // a pointer on its way to somewhere else changes nothing
        if (next === now) return;
        wave.kill();
        settle();
        if (now !== null) words[now].leave();
        words[next].enter(0.1);
        now = next;
      }, 70);
    },
    stop() {
      clearTimeout(waiting);
      watch.disconnect();
      wave.kill();
      sign.removeEventListener('pointermove', move);
      sign.removeEventListener('pointerdown', move);
      over.forEach((name) => sign.removeEventListener(name, settle));
      window.removeEventListener('resize', resized);
      words.forEach((w) => { w.stop(); gsap.set(w.letters, { clearProps: 'all' }); });
      delete sign.dataset.ready;
    },
  };
}
