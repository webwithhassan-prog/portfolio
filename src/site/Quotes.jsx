// Big lines, one at a time, that light up word by word while you scroll.
import { useLayoutEffect, useRef } from 'react';
import { useStill } from './still';
import { speak } from './motion/speak';

export default function Quotes({ lines, day }) {
  const root = useRef(null);
  const still = useStill();
  useLayoutEffect(() => (still ? undefined : speak(root.current, { day })), [still, day]);
  return (
    <section className={day ? 'quotes day' : 'quotes'} ref={root} style={{ '--lines': lines.length }}>
      <div className="quotes-view" data-view>
        {lines.map((line) => (
          <p key={line} data-line>
            {line.split(' ').map((word, i) => <span key={i}><span data-spoken>{word}</span>{' '}</span>)}
          </p>
        ))}
      </div>
    </section>
  );
}
