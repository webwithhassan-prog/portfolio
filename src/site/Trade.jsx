// A page for one kind of business: what a site for it can do, and the project
// that proves it. The texts are in trades.js.
import { projects } from './projects';
import { details, questions } from './details';
import { trades } from './trades';
import { contactFor, pageOf, tradeOf } from './site';
import OneSet from './OneSet.jsx';
import Key from './Key.jsx';
import Foot from './Foot.jsx';
import { Picture } from './Work.jsx';

const always = questions.filter(([q]) => /someone else built|cost|outside/.test(q));

export default function Trade({ id }) {
  const trade = trades.find((t) => t.id === id);
  const index = projects.findIndex((p) => p.id === trade.from);
  const step = { id, wall: trade.wall, em: trade.em, sun: projects[index].sun, parts: projects[index].parts };
  return (
    <>
      <main>
        <OneSet step={step} index={index}>
          <div className="say"><h1>{trade.title}</h1><p>{trade.text}</p></div>
          <Key href={contactFor(id)}>Start a project</Key>
        </OneSet>

        <section className="can" aria-labelledby="can-title">
          <h2 id="can-title">What it can do</h2>
          <div className="can-lists">
            {trade.can.map(([name, lines]) => (
              <div key={name}><h3>{name}</h3><ul>{lines.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </section>

        <section className="proof-work" aria-labelledby="proof-title">
          <h2 id="proof-title">{trade.proof.length > 1 ? 'Look at the projects' : 'Look at the project'}</h2>
          <div className="jobs">
            {trade.proof.map((name) => {
              const p = projects.find((x) => x.id === name);
              return (
                <article className="job" key={name} style={{ '--light': p.sun }}>
                  <Picture project={p} sizes="(max-width: 860px) 80vw, 45vw" />
                  <div className="job-words">
                    <h3><a href={pageOf(name)}>{p.name}</a></h3>
                    <p className="kind">{details[name].kind}</p>
                    <ul className="points">{details[name].points.map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="ways"><a href={pageOf(name)}>See every part<span className="hidden"> of {p.name}</span></a></p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="questions" aria-labelledby="questions-title">
          <h2 id="questions-title">Questions before you write</h2>
          <div>
            {[trade.ask, ...always].map(([q, a], i) => <details key={q} name="questions" open={i === 0 || undefined}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="next" aria-labelledby="next-title">
          <div className="next-words">
            <h2 id="next-title">Tell us about your business</h2>
            <Key href={contactFor(id)}>Start a project</Key>
          </div>
          <nav aria-label="Other trades">
            <p className="kind">Also made for</p>
            <ul>{trades.filter((t) => t.id !== id).map((t) => <li key={t.id}><a href={tradeOf(t.id)}>{t.name}</a></li>)}</ul>
          </nav>
        </section>
      </main>
      <Foot />
    </>
  );
}
