// The giant word on the wall. It is decoration: the real name is in the text below.
export default function Word({ step }) {
  const { wall, em, short, space } = step;
  return (
    <div className="word" data-word data-short={short || undefined} data-space={space || undefined} data-single={wall.length === 1 || undefined} style={{ '--em': em[0], '--em-tall': em[1] }} aria-hidden="true">
      {wall.map((line) => (
        <span className="line" key={line}>
          {[...line].map((letter, i) => (
            <span className="mask" key={i}><span className="letter" data-letter>{letter === ' ' ? '\u00a0' : letter}</span></span>
          ))}
        </span>
      ))}
    </div>
  );
}
