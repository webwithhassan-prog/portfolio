// "What goes inside": parts swing in around the screen from far outside, and
// leave on the other side. They always turn the same way, also when the
// visitor scrolls back up or changes their mind halfway.
// way: 1 = far outside, half a turn back. 0 = in place. -1 = far outside, half a turn on.
import { gsap } from 'gsap';

function measure(box, scene) {
  const frame = scene.getBoundingClientRect();
  const place = box.parentElement.getBoundingClientRect();
  const right = place.left + place.width / 2 - (frame.left + frame.width / 2);
  const down = place.top + place.height / 2 - (frame.top + frame.height / 2);
  return { right, down, distance: Math.hypot(right, down), angle: Math.atan2(down, right) };
}

export function makeCircle(scene, boxes) {
  const parts = boxes.map((box) => ({ box, way: 1, at: null }));

  const show = (p) => {
    const { right, down, distance, angle } = p.at;
    const far = distance * (1 + Math.abs(p.way) * 1.3);
    const turned = angle - p.way * Math.PI;
    gsap.set(p.box, {
      x: Math.cos(turned) * far - right,
      y: Math.sin(turned) * far - down,
      rotation: p.way * -200,
      scale: 1 - Math.abs(p.way) * 0.45,
      autoAlpha: Math.min(1, (1 - Math.abs(p.way)) * 3),
    });
  };
  const start = (p) => { gsap.killTweensOf(p); p.at = measure(p.box, scene); };

  return {
    enter() {
      parts.forEach((p, i) => {
        start(p);
        const move = { onUpdate: show, onUpdateParams: [p] };
        // Still on its way out: let it finish leaving, then come round again.
        const left = p.way < 0 ? (1 + p.way) * 0.35 : 0;
        if (left) gsap.to(p, { way: -1, duration: left, ease: 'none', ...move });
        gsap.fromTo(p, { way: p.way > 0 ? p.way : 1 }, {
          way: 0, duration: 1.7, delay: left + i * 0.07, ease: 'power3.out', immediateRender: false, ...move,
        });
      });
    },
    leave() {
      parts.forEach((p, i) => {
        start(p);
        if (p.way > 0.6) { p.way = 1; show(p); return; } // it had hardly come in
        gsap.to(p, { way: -1, duration: 0.8, delay: i * 0.03, ease: 'power2.in', onUpdate: show, onUpdateParams: [p] });
      });
    },
    stop: () => parts.forEach((p) => gsap.killTweensOf(p)),
  };
}
