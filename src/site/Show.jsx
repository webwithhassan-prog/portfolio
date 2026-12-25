// One room, one camera that never moves. Scrolling picks a step; the monitor,
// the word on the wall, the sunlight and the cards change around it.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { featured, projects, steps } from './projects';
import { pageOf } from './site';
import { makeShow } from './motion/show';
import { depth } from './motion/depth';
import { useStill } from './still';
import { useOpenCard } from './useOpenCard';
import Word from './Word.jsx';
import Monitor from './Monitor.jsx';
import Parts from './Parts.jsx';
import Arrows from './Arrows.jsx';
import Top from './Top.jsx';
import { HeroText, ProjectText } from './Text.jsx';

const nameOf = (p) => p.menu ?? p.name;
const names = projects.map(nameOf); // for the cards of the hero: one piece from every project
const stops = ['the start', ...featured.map(nameOf)];

export function Room({ sun }) {
  return (
    <>
      <div className="wall" />
      <div className="sun" data-sun style={sun ? { backgroundColor: sun } : undefined} />
    </>
  );
}

// Listen for the arrow keys on the page and for a swipe sideways on the stage.
function onKeyAndSwipe(stage, key, move) {
  let from = null;
  const start = (e) => { from = e.touches.length === 1 ? e.touches[0] : null; };
  const end = (e) => {
    if (!from) return;
    const right = e.changedTouches[0].clientX - from.clientX;
    const down = e.changedTouches[0].clientY - from.clientY;
    from = null;
    if (Math.abs(right) > 48 && Math.abs(right) > Math.abs(down) * 1.5) move(right < 0 ? 1 : -1);
  };
  window.addEventListener('keydown', key);
  stage.addEventListener('touchstart', start, { passive: true });
  stage.addEventListener('touchend', end, { passive: true });
  return () => {
    window.removeEventListener('keydown', key);
    stage.removeEventListener('touchstart', start);
    stage.removeEventListener('touchend', end);
  };
}

// The small bars: one for each project, the current one is dark.
function Steps({ step, onGo }) {
  return (
    <nav className="steps" aria-label="Projects" data-late data-first={step === 0 || undefined}>
      {stops.slice(1).map((name, i) => (
        <button type="button" key={name} title={name} aria-current={step === i + 1 || undefined} onClick={() => onGo(i + 1)}><span>{name}</span></button>
      ))}
    </nav>
  );
}

function MovingShow() {
  const root = useRef(null);
  const show = useRef(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  // Going somewhere on purpose (menu, card, arrow, swipe): that step starts at
  // once and the page scrolls after it, without stopping at the ones between.
  const goal = useRef(null);
  const middle = useRef(0);
  const jump = useCallback((n) => {
    goal.current = n;
    setStep(n);
    const marker = root.current.querySelector(`[data-marker="${n}"]`);
    const top = marker.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: n === 0 ? 0 : top + marker.offsetHeight / 2 - window.innerHeight / 2, behavior: 'smooth' });
  }, []);

  // Which step is in the middle of the window? Wait a moment, so that a quick
  // scroll past five projects does not start five shows.
  useEffect(() => {
    let wait;
    const watch = new IntersectionObserver((seen) => {
      const now = seen.find((e) => e.isIntersecting);
      if (!now) return;
      middle.current = Number(now.target.dataset.marker);
      if (goal.current !== null) return;
      clearTimeout(wait);
      wait = setTimeout(() => setStep(middle.current), 90);
    }, { rootMargin: '-50% 0px -50% 0px' });
    root.current.querySelectorAll('[data-marker]').forEach((m) => watch.observe(m));
    // Arrived, or the visitor took over: from here on the scroll decides again.
    const release = () => { if (goal.current !== null) { goal.current = null; setStep(middle.current); } };
    const signs = ['scrollend', 'wheel', 'touchmove'];
    signs.forEach((s) => window.addEventListener(s, release, { passive: true }));
    return () => { clearTimeout(wait); watch.disconnect(); signs.forEach((s) => window.removeEventListener(s, release)); };
  }, []);

  // One project back or on: the arrows, the arrow keys, or a swipe sideways.
  const move = useCallback((way) => {
    const next = step + way;
    if (next >= 0 && next < steps.length) jump(next);
  }, [step, jump]);
  useEffect(() => {
    const key = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') move(e.key === 'ArrowRight' ? 1 : -1);
    };
    const stage = root.current.querySelector('.stage');
    return onKeyAndSwipe(stage, key, move);
  }, [move]);

  useLayoutEffect(() => {
    const made = makeShow(root.current, { onOpen: () => setReady(true) });
    show.current = made;
    // The film is for people who arrive at the top, and only if the page was quick.
    made.open(document.documentElement.classList.contains('film') && window.scrollY < window.innerHeight * 0.3 && performance.now() < 1800);
    return () => made.stop();
  }, []);

  // The project cards are in the page once the opening is over (`ready`), or as
  // soon as someone scrolls before that.
  const loaded = ready || step > 0;
  useEffect(() => { if (loaded) show.current.go(step); }, [step, loaded]);

  // The mouse moves the cards of this step only.
  useEffect(() => {
    if (!ready) return undefined;
    const near = [...root.current.querySelectorAll(`[data-parts="${step}"] [data-near]`)];
    return depth(root.current, near);
  }, [step, ready]);

  const [open, press] = useOpenCard(root, step);

  // On touch the first tap shows whose card it is, the second one goes there.
  const last = useRef(null);
  const pressHero = (part, id, e) => {
    const touch = e.nativeEvent.pointerType === 'touch';
    if (touch && last.current !== id) { last.current = id; return; }
    last.current = null;
    if (part.project < featured.length) jump(part.project + 1);
    else window.location.assign(pageOf(projects[part.project].id));
  };

  return (
      <section className="show" ref={root} data-set data-waiting="" style={{ '--steps': steps.length }}>
        <Top onHome={(e) => { e.preventDefault(); jump(0); }} />
        {steps.map((s, i) => <div className="marker" key={s.id} data-marker={i} id={i === 1 ? 'projects' : undefined} style={{ '--i': i }} />)}

        <div className="stage">
          <Room />
          <div className="scene behind">{steps.map((s) => <Word key={s.id} step={s} />)}</div>
          <div className="scene" data-scene>
            <Monitor />
            <Parts
              step={steps[0]} index={0} names={names}
              onPoint={(part) => show.current?.preview(part.project)} onPress={pressHero}
            />
            {loaded && featured.map((p, i) => (
              <Parts key={p.id} step={p} index={i + 1} open={open} onPress={(_, id) => press(id)} />
            ))}
          </div>

          <Arrows stops={stops} step={step} onMove={move} onLeave={() => document.getElementById('work').scrollIntoView({ behavior: 'smooth' })} />
          <Steps step={step} onGo={jump} />

          <div className="words">
            <div className="text" data-text><HeroText onNext={(e) => { e.preventDefault(); jump(1); }} /></div>
            {featured.map((p) => <div className="text" data-text key={p.id}><ProjectText project={p} /></div>)}
          </div>
        </div>
      </section>
  );
}

// With "reduce motion" on: the same sets, one under another, nothing moves.
function StillShow() {
  return (
    <div data-set>
      <Top />
      {steps.map((s, i) => (
        <section className="still" key={s.id} id={i === 1 ? 'projects' : undefined}>
          <div className="stage">
            <Room sun={s.sun} />
            <div className="scene behind"><Word step={s} /></div>
            <div className="scene">
              <Monitor only={i === 0 ? 0 : i - 1} />
              <Parts step={s} index={i} names={i === 0 ? names : undefined} onPress={i === 0 ? (part) => window.location.assign(pageOf(projects[part.project].id)) : undefined} />
            </div>
            <div className="words"><div className="text">{i === 0 ? <HeroText /> : <ProjectText project={s} />}</div></div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default function Show() {
  return useStill() ? <StillShow /> : <MovingShow />;
}
