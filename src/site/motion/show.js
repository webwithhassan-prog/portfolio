// The conductor. It gets a step (0 = the hero, then the projects of the show) and tells
// every other animation to play forwards from wherever it is now. Steps may
// change at any moment, so nothing here waits for something else to end.
import { gsap } from 'gsap';
import { projects, steps } from '../projects';
import { cover, opening } from './opening';
import { makeWord } from './word';
import { makeCircle } from './circle';
import { dropIn, fallAway } from './dropParts';
import { gust, sunlight } from './sunlight';
import { swapText } from './words';
import { wipe } from './wipe';
import { playRecording } from './recording';

export function makeShow(root, { onOpen }) {
  const all = (name, box = root) => [...box.querySelectorAll(`[data-${name}]`)];
  const [scene] = all('scene');
  const [monitor] = all('monitor');
  const [sun] = all('sun');
  const screens = all('screen');
  const texts = all('text');
  const words = all('word').map(makeWord);
  const circles = {};
  const at = (id) => projects.findIndex((p) => p.id === id);
  let step = null;
  let playing = null;
  let shown = -1;

  const boxesOf = (n) => all('fly', root.querySelector(`[data-parts="${n}"]`));
  const circleOf = (n) => (circles[n] ??= makeCircle(scene, boxesOf(n)));
  const screenTo = (n) => {
    if (n === shown) return;
    if (shown >= 0) playRecording(screens[shown], false);
    shown = n;
    wipe(screens, n);
    playRecording(screens[n], true);
  };

  return {
    // First visit at the top of the page: the film. Anywhere else: straight in.
    async open(film) {
      delete root.dataset.waiting;
      gsap.set(texts, { autoAlpha: 0 });
      if (!film) { gsap.set(all('late'), { autoAlpha: 1 }); onOpen(); return; }
      step = 0;
      gsap.set(texts[0], { autoAlpha: 1 });
      cover(monitor);
      gsap.set(screens[at('dinesync')], { zIndex: 1 });
      root.dataset.film = '';
      await Promise.race([
        Promise.all([document.fonts.ready, ...screens.map((s) => s.querySelector('img')?.decode().catch(() => {}))]),
        new Promise((done) => setTimeout(done, 1500)),
      ]);
      if (!root.isConnected) return;
      const order = ['soap-shop', 'rg-travels', 'kairo', 'fitness-zone', 'legacy-textiles']
        .map(at); // the dark ones side by side, so nothing flashes
      playing = opening({
        monitor, screens, order,
        letters: words[0].letters,
        parts: boxesOf(0),
        late: [...all('late'), ...texts[0].children],
        onDone: () => { delete root.dataset.film; shown = order.at(-1); playing = null; onOpen(); },
      });
    },
    go(next) {
      if (next === step) return;
      playing?.finish();
      const old = step;
      step = next;
      if (old !== null) words[old].leave();
      if (old === 0) fallAway(boxesOf(0));
      else if (old !== null) circleOf(old).leave();
      words[next].enter(old === null ? 0 : 0.25);
      if (next === 0) dropIn(boxesOf(0));
      else { circleOf(next).enter(); screenTo(next - 1); }
      sunlight(sun, steps[next].sun);
      gust(sun);
      swapText(texts, next);
    },
    // Point at a card in the hero and the monitor and the light follow it.
    preview(project) {
      if (step !== 0 || playing) return;
      screenTo(project);
      sunlight(sun, projects[project].sun);
    },
    stop() {
      playing?.stop();
      words.forEach((w) => w.stop());
      Object.values(circles).forEach((c) => c.stop());
      gsap.killTweensOf([sun, monitor, ...screens]);
    },
  };
}
