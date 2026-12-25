// The real pieces of a project, standing around the screen. CSS puts each one in
// its final place; the animations only bring it there. Nested boxes, so that no
// two animations ever move the same one:
// place (CSS) > near (mouse depth) > fly (drop or circle) > lift (press) > card (nudge)
import { nudge } from './motion/nudge';

export default function Parts({ step, index, names, onPoint, onPress, open }) {
  return (
    <div className="parts" data-parts={index}>
      {step.parts.map((part) => {
        const name = names ? names[part.project] : part.name;
        const id = `${index}-${part.picture}`;
        const [x, y, w] = part.wide;
        const [tx, ty, tw] = part.tall ?? part.wide;
        return (
          <div
            key={id}
            className={`place${part.tall ? '' : ' wide-only'}${open === id ? ' is-open' : ''}`}
            style={{
              '--x': `${x}%`, '--y': `${y}%`, '--w': `${w}cqw`,
              '--tx': `${tx}%`, '--ty': `${ty}%`, '--tw': `${tw}cqw`,
              '--turn': `${part.turn}deg`, '--shape': part.width / part.height,
              '--round': `${part.round * 100}% / ${(part.round * part.width * 100) / part.height}%`,
            }}
          >
            <div className="near" data-near>
              <div className="fly" data-fly>
                <div className="lift" data-lift={id}>
                  <button
                    type="button"
                    className={`card${part.round === 0 ? ' cut-out' : ''}${part.round === 0.5 ? ' glow' : ''}`}
                    aria-label={names ? `See ${name}` : `${name}, look closer`}
                    aria-pressed={names ? undefined : open === id}
                    onPointerEnter={(e) => { if (open !== id) nudge(e.currentTarget, e); onPoint?.(part); }}
                    onFocus={() => onPoint?.(part)}
                    onClick={(e) => onPress?.(part, id, e)}
                  >
                    <img src={part.src} alt="" width={part.width} height={part.height} draggable="false" />
                    <span className="tag">{name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
