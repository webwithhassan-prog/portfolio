// The six seconds of each place, drawn as a bar that fills. It can be paused,
// and it starts again from empty for the next place.
import { gsap } from 'gsap';

export function clock(bars, now, onDone) {
  gsap.set(bars, { scaleX: 0 });
  const time = gsap.to(bars[now], { scaleX: 1, duration: 6, ease: 'none', paused: true, onComplete: onDone });
  return { run: (on) => time.paused(!on), stop: () => time.kill() };
}
