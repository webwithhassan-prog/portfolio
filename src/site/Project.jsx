// A page of its own for each project: its set, its parts one by one, and the
// way to the next one.
import { extra, projects } from './projects';
import { details } from './details';
import { tradesOf } from './trades';
import { contactFor, pageOf, tradeOf } from './site';
import OneSet from './OneSet.jsx';
import Key from './Key.jsx';
import Foot from './Foot.jsx';
import { PageText } from './Text.jsx';
import { Picture } from './Work.jsx';

export default function Project({ id }) {
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const { title, kind, inside, built } = details[id];
  const before = projects[(index + projects.length - 1) % projects.length];
  const after = projects[(index + 1) % projects.length];
  const trades = tradesOf(id);
  const piece = ([picture, name, text]) => {
    const part = picture && (project.parts.find((p) => p.picture === picture) ?? extra(picture));
    return (
      <li key={name} data-picture={part ? '' : undefined}>
        {part && <img className={part.round === 0 ? 'bare' : part.round === 0.5 ? 'orb' : undefined} src={part.src} alt={`${project.name}: ${name.toLowerCase()}`} width={part.width} height={part.height} loading="lazy" style={{ '--round': `${part.round * 100}% / ${(part.round * part.width * 100) / part.height}%` }} />}
        <div><h3>{name}</h3><p>{text}</p></div>
      </li>
    );
  };

  return (
    <>
      <main>
        <OneSet step={project} index={index}><PageText project={project} title={title} kind={kind} /></OneSet>

        <section className="inside" aria-labelledby="inside-title">
          <div className="head">
            <h2 id="inside-title">What is inside</h2>
            <dl className="facts">
              <div><dt>What it is</dt><dd>{kind}</dd></div>
              {built && <div><dt>Built with</dt><dd>{built.join(', ')}</dd></div>}
              <div><dt>Where</dt><dd>{project.url ? <a href={project.url} target="_blank" rel="noopener">{new URL(project.url).host.replace('www.', '')}</a> : 'Not public yet'}</dd></div>
              {trades.length > 0 && <div><dt>For whom</dt><dd>{trades.map((t, n) => <span key={t.id}>{n > 0 && ', '}<a href={tradeOf(t.id)}>{t.name}</a></span>)}</dd></div>}
            </dl>
          </div>
          <ul className="pieces">
            {inside.filter(([picture]) => picture).map(piece)}
            <li data-picture="">
              <span className="phone"><img src={project.phone} alt={`${project.name} on a phone`} width="585" height="1200" loading="lazy" /></span>
              <div><h3>On a phone</h3><p>The same site in a small window.</p></div>
            </li>
            {inside.filter(([picture]) => !picture).map(piece)}
          </ul>
        </section>

        <section className="next" aria-labelledby="next-title">
          <div className="next-words">
            <h2 id="next-title">Something like this for your business?</h2>
            <Key href={contactFor(id)}>Start a project</Key>
          </div>
          <nav aria-label="More projects">
            <div className="job" style={{ '--light': after.sun }}>
              <Picture project={after} sizes="(max-width: 699px) 80vw, 40vw" />
              <h3><a href={pageOf(after.id)}><span className="hidden">Next project: </span>{after.name}</a></h3>
              <p className="kind">{details[after.id].kind}</p>
            </div>
            <a className="before" href={pageOf(before.id)}>Previous: {before.name}</a>
          </nav>
        </section>
      </main>
      <Foot />
    </>
  );
}
