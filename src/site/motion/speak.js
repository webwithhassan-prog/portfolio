// Follows the scroll on purpose: each word lights up as you move down, the line
// makes room for the next one, and the room goes from night to morning. This is
// the only animation on the site that is tied to the scroll in both directions.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const DIM = 0.14; // the words are there from the start, waiting for their light

export function speak(root, { day }) {
  gsap.registerPlugin(ScrollTrigger);
  const view = root.querySelector('[data-view]');
  const lines = [...root.querySelectorAll('[data-line]')];
  const bar = document.querySelector('.top');
  let morning = 0;
  // The menu lies on the night as well, so its letters turn white there.
  const night = () => bar?.toggleAttribute('data-night', !day && root.getBoundingClientRect().top < 40 && story.time() < morning);
  const story = gsap.timeline({
    onUpdate: () => night(),
    scrollTrigger: { trigger: root, start: day ? 'top 45%' : 'top 40%', end: 'bottom bottom', scrub: 0.5, onToggle: () => night(), onUpdate: () => night() },
  });
  if (!day) story.fromTo(view, { backgroundColor: '#b3c0e6' }, { backgroundColor: '#16224f', duration: 0.35, ease: 'none' }, 0);

  lines.forEach((line, i) => {
    const last = i === lines.length - 1;
    const at = i * 1.8 + (day ? 0.1 : 0.3);
    const words = line.querySelectorAll('[data-spoken]');
    story.fromTo(line, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'none' }, at - 0.1);
    story.fromTo(words, { opacity: DIM }, { opacity: 1, duration: 0.3, stagger: { amount: 0.8 }, ease: 'none' }, at);
    if (last && !day) {
      // Morning comes just before the last line.
      morning = at - 0.2;
      story.to(view, { backgroundColor: '#f5f7fd', duration: 0.35, ease: 'none' }, at - 0.35);
      gsap.set(line, { color: '#10162b' });
    }
    if (last) story.to({}, { duration: 0.5 });
    else story.to(line, { autoAlpha: 0, y: -40, duration: 0.3, ease: 'power1.in' }, at + 1.4);
  });
  return () => {
    story.scrollTrigger?.kill();
    story.kill();
    bar?.removeAttribute('data-night');
    gsap.set([view, ...lines, ...root.querySelectorAll('[data-spoken]')], { clearProps: 'all' });
  };
}
