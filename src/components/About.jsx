import { eyebrow, sectionHeading } from './classNames';
import Reveal from './Reveal';
import SplitReveal from './SplitReveal';

const facts = [
  { label: 'Based in', value: 'Lahore, Pakistan' },
  { label: 'Studying', value: 'BSCS (in progress)' },
  { label: 'Focus', value: 'MERN & PHP web apps' },
  { label: 'Projects shipped', value: '2 live sites' },
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="py-24 outline-none sm:py-28">
      <div className="container-narrow">
        <Reveal as="p" className={eyebrow}>
          About Me
        </Reveal>
        <SplitReveal as="h2" className={sectionHeading} delay={80}>
          A bit about my journey
        </SplitReveal>

        <Reveal as="div" delay={220} className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <p className="text-[16px] leading-[1.8] text-text">
            I'm a Computer Science undergraduate (BSCS) based in Lahore,
            Pakistan, currently focused on full stack web development. I work
            across the MERN stack (MongoDB, Express, React, Node.js) and PHP,
            with a C++ foundation from my coursework in data structures and
            algorithms.
            <br />
            <br />
            I've independently built and shipped two production websites —{' '}
            <strong className="text-text-h">rgtravels.pk</strong>, a Hajj &amp; Umrah travel agency site, and{' '}
            <strong className="text-text-h">fitnesszone.ltd</strong>, a women's wellness membership
            platform — handling everything from database design to frontend UI to
            deployment. I enjoy turning real business requirements into
            clean, working products.
            <br />
            <br />
            I'm currently expanding into Python, learning Django and Django
            REST Framework to round out my backend skill set alongside
            Node.js and PHP.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1.5 rounded-[10px] border border-border bg-surface p-[18px]"
              >
                <span className="text-xs uppercase tracking-wide text-text-dim">{f.label}</span>
                <span className="text-[15px] font-semibold text-text-h">{f.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
