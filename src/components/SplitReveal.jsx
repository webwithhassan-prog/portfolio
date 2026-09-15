import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveals text word-by-word with a staggered fade + slide-up as it scrolls
 * into view. Pass either a plain string as children, or a `words` array of
 * `{ text, className }` when part of the string needs its own styling
 * (e.g. an accent-colored name).
 */
export default function SplitReveal({
  children,
  words: wordsProp,
  className = '',
  as: Tag = 'span',
  delay = 0,
  stagger = 0.045,
}) {
  const ref = useRef(null);
  const words = wordsProp ?? (typeof children === 'string' ? children.split(' ').map((text) => ({ text })) : []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wordEls = el.querySelectorAll('[data-word]');
    if (!wordEls.length) return;

    if (prefersReducedMotion()) {
      gsap.set(wordEls, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(wordEls, { opacity: 0, y: 18 });

    const play = () => {
      gsap.to(wordEls, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: delay / 1000,
        stagger,
        ease: 'power3.out',
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: play,
    });

    if (trigger.isActive) {
      play();
      trigger.kill();
    }

    return () => {
      trigger.kill();
    };
  }, [delay, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-word className={`inline-block ${w.className || ''}`}>
          {w.text}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
