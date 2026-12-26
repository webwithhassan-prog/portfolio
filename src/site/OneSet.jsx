// The room with one project in it: its word rises, its parts swing in once.
// Used on the page of a project and on the page of a trade.
import { useLayoutEffect, useRef } from 'react';
import { useStill } from './still';
import { useOpenCard } from './useOpenCard';
import { makeSet } from './motion/set';
import { Room } from './Show.jsx';
import Top from './Top.jsx';
import Word from './Word.jsx';
import Monitor from './Monitor.jsx';
import Parts from './Parts.jsx';

export default function OneSet({ step, index, children }) {
  const root = useRef(null);
  const still = useStill();
  const [open, press] = useOpenCard(root, step.id);
  useLayoutEffect(() => (still ? undefined : makeSet(root.current)), [still]);

  return (
    <section className={still ? 'one still' : 'one'} ref={root} data-set data-waiting="">
      <Top />
      <div className="stage">
        <Room sun={step.sun} />
        <div className="scene behind"><Word step={step} /></div>
        <div className="scene" data-scene>
          <Monitor only={index} film={!still} />
          <Parts step={step} index={index + 1} open={open} onPress={(_, card) => press(card)} />
        </div>
        <div className="words"><div className="text">{children}</div></div>
      </div>
    </section>
  );
}
