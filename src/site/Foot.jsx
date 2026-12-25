// The end of the page: the main projects, the way to the rest, and the name once
// more, as big as the window. Point at a project and the big name turns into it.
import { useEffect, useRef, useState } from 'react';
import { hero, main } from './projects';
import { pageOf, site } from './site';
import { useStill } from './still';
import { makeSign } from './motion/sign';
import Word from './Word.jsx';

const sections = [['/#services', 'Services'], ['/#about', 'About'], ['/#questions', 'Questions'], ['/#contact', 'Contact']];

export default function Foot() {
  const box = useRef(null);
  const sign = useRef(null);
  const still = useStill();
  const [near, setNear] = useState(false);

  // The other names are only made once somebody comes near the end.
  useEffect(() => {
    if (still) return undefined;
    const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { watch.disconnect(); setNear(true); } }, { rootMargin: '0px 0px 80% 0px' });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [still]);
  useEffect(() => {
    if (still || !near) return undefined;
    const made = makeSign(box.current.querySelector('[data-sign]'));
    sign.current = made;
    return () => { sign.current = null; made.stop(); };
  }, [still, near]);

  const up = (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); };
  const back = () => sign.current?.show(0);

  return (
    <footer className="foot-page" ref={box}>
      <div className="foot-in">
        <nav aria-label="All pages">
          <div>
            <h2>Projects</h2>
            <ul className="foot-projects" onPointerLeave={back} onBlur={back}>
              {main.map((p, i) => {
                const point = () => sign.current?.show(i + 1);
                return <li key={p.id}><a href={pageOf(p.id)} onPointerEnter={point} onFocus={point}>{p.menu || p.name}</a></li>;
              })}
              <li><a href="/#work" onPointerEnter={back}>All eight projects</a></li>
            </ul>
          </div>
          <div><h2>Home page</h2><ul>{sections.map(([to, name]) => <li key={to}><a href={to}>{name}</a></li>)}</ul></div>
        </nav>
        <div className="foot-row">
          <p>© 2026 {site.name}, {site.place}</p>
          <a href="#top" onClick={up}>
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5m-5 5 5-5 5 5" /></svg>
          </a>
        </div>
        <div className="sign" data-sign aria-hidden="true">
          <Word step={hero} />
          {near && main.map((p) => <div className="sign-other" key={p.id} style={{ color: p.sun }}><Word step={p} /></div>)}
        </div>
      </div>
    </footer>
  );
}
