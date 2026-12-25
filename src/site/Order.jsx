// What "front to back" means: one order in DineSync, seen from three places.
// Each place gets six seconds. Choosing one stops the clock.
import { useEffect, useRef, useState } from 'react';
import { file } from './projects';
import { useStill } from './still';
import { wipe } from './motion/wipe';
import { clock } from './motion/clock';

const places = [
  ['table', 'At the table', 'The guest scans the QR code. The menu opens in the browser, in English or Urdu, and the order goes straight to the kitchen.'],
  ['kitchen', 'In the kitchen', 'The ticket is there with the table, the dishes and a timer. Marked ready, it calls the waiter.'],
  ['cashier', 'At the till', 'The same order becomes one bill, with a receipt to print. Nobody typed it twice.'],
];

export default function Order() {
  const root = useRef(null);
  const time = useRef(null);
  const still = useStill();
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [near, setNear] = useState(false);
  const drawn = useRef(0);

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.35 });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (still || drawn.current === now) return;
    drawn.current = now;
    wipe([...root.current.querySelectorAll('[data-place]')], now);
  }, [now, still]);

  useEffect(() => {
    if (still) return undefined;
    time.current = clock(root.current.querySelectorAll('[data-bar]'), now, () => setNow((n) => (n + 1) % places.length));
    return time.current.stop;
  }, [now, still]);
  useEffect(() => { time.current?.run(playing && near); }, [playing, near, now, still]);

  return (
    <section className="order" id="how" ref={root} data-still={still || undefined} aria-labelledby="how-title">
      <div className="order-words">
        <h2 id="how-title">One order, from the table to the till</h2>
        <p className="lead">Front to back means that every screen knows what the others are doing. This is DineSync with an example order.</p>
        <ol>
          {places.map(([id, name, text], i) => (
            <li key={id} data-now={i === now || undefined}>
              <button type="button" aria-pressed={i === now} onClick={() => { setNow(i); setPlaying(false); }}>{name}</button>
              <p>{text}</p>
              <span className="bar" aria-hidden="true"><i data-bar /></span>
            </li>
          ))}
        </ol>
        <button type="button" className="quiet" onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      <div className="order-window">
        {places.map(([id, name]) => (
          <img key={id} data-place src={file(`order-${id}`)} alt={`DineSync, ${name.toLowerCase()}: the guest’s phone beside the ${id === 'cashier' ? 'receipt' : 'kitchen ticket'} for table 4`} width="1138" height="1080" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
