// A picture opens like a blind the first time it comes into view, the phone in
// front of it comes up from below, and then both stay. Pictures that are already on screen are left alone.
import { gsap } from 'gsap';

export function uncover(boxes) {
  const later = [...boxes].filter((b) => b.getBoundingClientRect().top > window.innerHeight);
  const phones = later.map((b) => b.parentElement.querySelector('[data-rise]')).filter(Boolean);
  gsap.set(later, { clipPath: 'inset(0% 0% 100% 0%)' });
  gsap.set(phones, { yPercent: 70 });
  const watch = new IntersectionObserver((seen) => seen.filter((e) => e.isIntersecting).forEach(({ target }) => {
    watch.unobserve(target);
    gsap.to(target.querySelector('[data-blind]'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power2.inOut', clearProps: 'clipPath' });
    gsap.to(target.querySelectorAll('[data-rise]'), { yPercent: 0, duration: 1.2, delay: 0.15, ease: 'power3.out', clearProps: 'transform' });
  }), { rootMargin: '0px 0px -12% 0px' });
  later.forEach((b) => watch.observe(b.parentElement)); // the box itself is clipped to nothing
  return () => { watch.disconnect(); gsap.killTweensOf([...later, ...phones]); gsap.set(later, { clearProps: 'clipPath' }); gsap.set(phones, { clearProps: 'transform' }); };
}
