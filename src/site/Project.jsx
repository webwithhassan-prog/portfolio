// A page of its own for each project: its set, its parts one by one, and the
// way to the next one.
import { useLayoutEffect, useRef } from 'react';
import { projects } from './projects';
import { details } from './details';
import { pageOf } from './site';
import { useStill } from './still';
import { useOpenCard } from './useOpenCard';
import { makeSet } from './motion/set';
import { Room } from './Show.jsx';
import Top from './Top.jsx';
import Word from './Word.jsx';
import Monitor from './Monitor.jsx';
import Parts from './Parts.jsx';
import Key from './Key.jsx';
import Foot from './Foot.jsx';
import { PageText } from './Text.jsx';

export default function Project({ id }) {
  const root = useRef(null);
  const still = useStill();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const { title, kind, inside, built } = details[id];
  const before = projects[(index + projects.length - 1) % projects.length];
  const after = projects[(index + 1) % projects.length];
  const [open, press] = useOpenCard(root, id);
  useLayoutEffect(() => (still ? undefined : makeSet(root.current)), [still]);

  return (
    <>
      <main>
        <section className={still ? 'one still' : 'one'} ref={root} data-set data-waiting="">
          <Top />
          <div className="stage">
            <Room sun={project.sun} />
            <div className="scene behind"><Word step={project} /></div>
            <div className="scene" data-scene>
              <Monitor only={index} film={!still} />
              <Parts step={project} index={index + 1} open={open} onPress={(_, card) => press(card)} />
            </div>
            <div className="words"><div className="text"><PageText project={project} title={title} /></div></div>
          </div>
        </section>

        <section className="inside" aria-labelledby="inside-title">
          <div className="head">
            <h2 id="inside-title">What is inside</h2>
            <dl className="facts">
              <div><dt>What it is</dt><dd>{kind}</dd></div>
              {built && <div><dt>Built with</dt><dd>{built.join(', ')}</dd></div>}
              <div><dt>Where</dt><dd>{project.url ? <a href={project.url} target="_blank" rel="noopener">{new URL(project.url).host.replace('www.', '')}</a> : 'Not public yet'}</dd></div>
            </dl>
          </div>
          <ul className="pieces">
            {inside.map(([picture, name, text]) => {
              const part = picture && project.parts.find((p) => p.picture === picture);
              return (
                <li key={name} data-picture={part ? '' : undefined}>
                  {part && <img className={part.round === 0 ? 'bare' : part.round === 0.5 ? 'orb' : undefined} src={part.src} alt={`${project.name}: ${name.toLowerCase()}`} width={part.width} height={part.height} loading="lazy" style={{ '--round': `${part.round * 100}% / ${(part.round * part.width * 100) / part.height}%` }} />}
                  <div><h3>{name}</h3><p>{text}</p></div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="next" aria-labelledby="next-title">
          <h2 id="next-title">Something like this for your business?</h2>
          <Key href="/#contact">Start a project</Key>
          <nav aria-label="More projects">
            <a href={pageOf(before.id)}>Previous: {before.name}</a>
            <a href={pageOf(after.id)}>Next: {after.name}</a>
          </nav>
        </section>
      </main>
      <Foot />
    </>
  );
}
