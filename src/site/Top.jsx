// The menu. It lies on the wall while the set is on screen and gets a paper
// background once the page below it starts. Small screens open it with a button.
import { useEffect, useRef } from 'react';
import { site } from './site';

const links = [['/#work', 'Work'], ['/#services', 'Services'], ['/#about', 'About']];

export default function Top({ onHome }) {
  const bar = useRef(null);
  const list = useRef(null);
  useEffect(() => {
    const set = document.querySelector('[data-set]');
    if (!set) return undefined;
    const watch = new IntersectionObserver(([e]) => { bar.current.toggleAttribute('data-solid', !e.isIntersecting); }, { rootMargin: '0px 0px -94% 0px' });
    watch.observe(set);
    return () => watch.disconnect();
  }, []);
  const shut = () => list.current.hidePopover?.();

  return (
    <header className="top" ref={bar} data-late>
      <a className="me" href="/" onClick={onHome}>{site.name}</a>
      <nav className="menu" aria-label="Main">{links.map(([to, name]) => <a key={to} href={to}>{name}</a>)}</nav>
      <a className="contact" href="/#contact"><span className="roomy">Start a project</span><span className="tight">Contact</span></a>
      <button type="button" className="open-menu" popoverTarget="menu">Menu</button>
      <nav className="small-menu" id="menu" popover="auto" ref={list} aria-label="Menu">
        {[...links, ['/#skills', 'Skills'], ['/#contact', 'Contact']].map(([to, name]) => <a key={to} href={to} onClick={shut}>{name}</a>)}
      </nav>
    </header>
  );
}
