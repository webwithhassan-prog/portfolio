// All projects with what is in them. The show above has five of them and is for
// looking, this list is for reading and comparing. The main ones get a big card
// with the site on a computer and on a phone, the others a smaller one.
import { useEffect, useRef } from 'react';
import { main, projects } from './projects';
import { details } from './details';
import { pageOf } from './site';
import { useStill } from './still';
import { uncover } from './motion/uncover';
import { Shot } from './Monitor.jsx';

export function Picture({ project, sizes }) {
  return (
    <a className="job-picture" href={pageOf(project.id)} tabIndex={-1} aria-hidden="true">
      <span className="job-window" data-blind><Shot project={project} sizes={sizes} lazy /></span>
      {project.phone && <span className="job-phone" data-rise><img src={project.phone} alt="" width="585" height="1200" loading="lazy" /></span>}
    </a>
  );
}

function Ways({ project: p }) {
  return (
    <p className="ways">
      <a href={pageOf(p.id)}>See every part<span className="hidden"> of {p.name}</span></a>
      {p.url ? <a href={p.url} target="_blank" rel="noopener">{p.domain === 'the live site' ? 'Open the live site' : `Open ${p.domain}`}</a> : <span>Not public yet</span>}
    </p>
  );
}

export default function Work() {
  const root = useRef(null);
  const still = useStill();
  useEffect(() => (still ? undefined : uncover(root.current.querySelectorAll('[data-blind]'))), [still]);

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-title">
      <div className="head">
        <h2 id="work-title">All eight projects</h2>
        <p className="lead">From a restaurant’s kitchen to a shop for handmade soap, and what people can do in each one.</p>
      </div>
      <div className="jobs">
        {main.map((p, i) => {
          const d = details[p.id];
          return (
            <article className="job" key={p.id} style={{ '--light': p.sun, '--n': i }}>
              <Picture project={p} sizes="(max-width: 860px) 80vw, 45vw" />
              <div className="job-words">
                <h3><a href={pageOf(p.id)}>{p.name}</a></h3>
                <p className="kind">{d.kind}</p>
                <ul className="points">{d.points.map((x) => <li key={x}>{x}</li>)}</ul>
                {d.built && <p className="built"><b>Built with</b> {d.built.join(', ')}</p>}
                <Ways project={p} />
              </div>
            </article>
          );
        })}
      </div>
      <div className="more">
        {projects.slice(main.length).map((p) => (
          <article className="job" key={p.id} style={{ '--light': p.sun }}>
            <Picture project={p} sizes="(max-width: 599px) 30vw, 45vw" />
            <div className="job-words">
              <h3><a href={pageOf(p.id)}>{p.name}</a></h3>
              <p className="kind">{details[p.id].kind}</p>
              <p className="about-it">{p.text}</p>
              <Ways project={p} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
