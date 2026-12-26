// What a client can ask for. The screen beside the list shows a project that
// proves the line you point at, or an empty screen: that one is for your site.
// On a phone the screen stays on top and follows the line you are reading.
import { useEffect, useRef, useState } from 'react';
import { projects } from './projects';
import { services } from './details';
import { pageOf, tradeOf } from './site';
import { ask } from './ask';
import { trades } from './trades';
import { useStill } from './still';
import { wipe } from './motion/wipe';
import { Shot } from './Monitor.jsx';

const nameOf = (id) => projects.find((p) => p.id === id).name;
const byScreen = (screen) => projects.find((p) => p.screen.includes(`/${screen}`));

export default function Services() {
  const root = useRef(null);
  const still = useStill();
  const [now, setNow] = useState(0);
  const drawn = useRef(0);
  useEffect(() => {
    const small = window.matchMedia('(max-width: 699px)');
    const lines = [...root.current.querySelectorAll('[data-offer]')];
    const watch = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting && small.matches) setNow(lines.indexOf(e.target)); }), { rootMargin: '-56% 0px -43% 0px' });
    lines.forEach((line) => watch.observe(line));
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (drawn.current === now) return;
    drawn.current = now;
    wipe([...root.current.querySelectorAll('[data-proof]')], now, still ? { duration: 0 } : { duration: 0.8 });
  }, [now, still]);

  return (
    <section className="services" id="services" ref={root} aria-labelledby="services-title">
      <div className="head"><h2 id="services-title">What you can ask for</h2></div>
      <div className="services-body">
        <ul className="offers">
          {services.map(([name, text, proof], i) => (
            <li key={name} data-offer data-now={i === now || undefined} onPointerEnter={() => setNow(i)} onFocus={() => setNow(i)} onPointerDown={() => setNow(i)}>
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="proof">
                {proof.length > 0 && <span>See it in {proof.map((id, n) => <span key={id}>{n > 0 && ' and '}<a href={pageOf(id)}>{nameOf(id)}</a></span>)}</span>}
                <a className="ask" href="#contact" onClick={() => ask(name)}>Ask for this<span className="hidden">: {name}</span></a>
              </p>
            </li>
          ))}
        </ul>
        <div className="proofs" aria-hidden="true">
          <div className="bezel"><div className="glass">
            {services.map(([name, , , screen]) => (
              <div className="screen" data-proof key={name}>
                {screen ? <Shot project={byScreen(screen)} sizes="(max-width: 699px) 62vw, 40vw" lazy /> : <span className="yours">Your site</span>}
              </div>
            ))}
          </div></div>
          <div className="neck" /><div className="foot" />
        </div>
      </div>
      <div className="trades">
        <h3>Made for your trade</h3>
        <ul>{trades.map((t) => <li key={t.id}><a href={tradeOf(t.id)}>{t.name}</a></li>)}</ul>
      </div>
    </section>
  );
}
