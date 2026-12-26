// The words at the bottom of the set: who, what, and one main button.
import Key from './Key.jsx';
import { contactFor, pageOf } from './site';


export function HeroText({ onNext }) {
  return (
    <>
      <div className="say">
        <h1>Creative Sites builds websites and web apps, front to back.</h1>
        <p>Seven are live and one is on its way. Pick a card, or <a href="#projects" onClick={onNext}>scroll through five of them</a>.</p>
      </div>
      <Key href="/#contact">Start a project</Key>
    </>
  );
}

const openName = (p) => (p.domain === 'the live site' ? 'Open the live site' : `Open ${p.domain}`);

export function ProjectText({ project }) {
  return (
    <>
      <div className="say">
        <h2>{project.name}</h2>
        <p>{project.text}</p>
      </div>
      <div className="ways">
        <Key href={pageOf(project.id)}>Look inside</Key>
        {project.url ? <a href={project.url} target="_blank" rel="noopener">{openName(project)}</a> : <span>Not public yet</span>}
      </div>
    </>
  );
}

// On the project’s own page: the page title, and the way out to the real thing.
export function PageText({ project, title, kind }) {
  const text = project.text.replace(`${kind}. `, ''); // the title has said it already
  return (
    <>
      <div className="say">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {project.url ? <Key href={project.url} away>{openName(project)}</Key> : <Key href={contactFor(project.id)}>Start a project</Key>}
    </>
  );
}
