// The two arrow keys of the same keyboard as the Enter key: one project back,
// one project on. They sit left and right of the set, or beside the small bars
// where there is no room. At the start the left key rests; at the last project
// the right key points down and leads to the full list.
import { press } from './motion/press';

function Arrow({ way, name, onMove, onLeave }) {
  const back = way < 0;
  const leave = !back && !name;
  return (
    <button
      type="button" className={`arrow ${back ? 'back' : 'on'}${leave ? ' down' : ''}`} {...press}
      aria-label={name ? `${back ? 'Previous' : 'Next'}: ${name}` : leave ? 'See all projects' : 'Previous project'}
      aria-disabled={(back && !name) || undefined} onClick={() => (leave ? onLeave() : name && onMove(way))}
    >
      <span className="arrow-cap">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={back ? 'M19 12H5m5-5-5 5 5 5' : leave ? 'M12 5v14m-5-5 5 5 5-5' : 'M5 12h14m-5-5 5 5-5 5'} />
        </svg>
      </span>
    </button>
  );
}

// `stops` are the names of all steps, the start included.
export default function Arrows({ stops, step, onMove, onLeave }) {
  return (
    <div className="arrows" role="group" aria-label="Step through the projects" data-late>
      <Arrow way={-1} name={stops[step - 1]} onMove={onMove} />
      <Arrow way={1} name={stops[step + 1]} onMove={onMove} onLeave={onLeave} />
    </div>
  );
}
