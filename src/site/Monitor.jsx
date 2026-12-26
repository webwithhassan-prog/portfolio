// The screen standing in the room. All project pictures lie on top of each
// other; the wipe animation decides which one is on top. A project that nobody
// can visit yet has a recording as well (`film`).
import { useEffect, useState } from 'react';
import { featured, projects } from './projects';

export function Shot({ project, sizes, lazy, first }) {
  return (
    <img
      src={project.screen} srcSet={`${project.small} 720w, ${project.screen} 1440w`} sizes={sizes}
      alt="" width="1440" height="900" loading={lazy ? 'lazy' : undefined} fetchPriority={first === undefined ? undefined : first ? 'high' : 'low'}
    />
  );
}

export default function Monitor({ only, film = only === undefined }) {
  const list = only === undefined ? projects : [projects[only]];
  // Two projects are not in the show. Their pictures come once the page has loaded.
  const [rest, setRest] = useState(only !== undefined);
  useEffect(() => {
    const on = () => setRest(true);
    if (document.readyState === 'complete') { const wait = setTimeout(on, 0); return () => clearTimeout(wait); }
    window.addEventListener('load', on);
    return () => window.removeEventListener('load', on);
  }, []);
  return (
    <div className="monitor" data-monitor>
      <div className="bezel">
        <div className="glass" data-glass>
          {list.map((p, i) => (
            <div key={p.id} className="screen" data-screen>
              {(rest || featured.includes(p)) && <Shot project={p} first={i === 0} sizes={only === undefined ? '(max-aspect-ratio: 1/1) 50vw, 100vw' : '(max-aspect-ratio: 1/1) 74vw, 45vw'} />}
              {p.film && film && <video data-film-of={p.id} src={p.film} muted playsInline preload="none" tabIndex="-1" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
      <div className="neck" />
      <div className="foot" />
    </div>
  );
}
