// Who is behind it, which tools were used where, and the questions people ask.
import { projects } from './projects';
import { alsoUsed, learning, questions, tools } from './details';
import { pageOf, site } from './site';

const short = (id) => { const p = projects.find((x) => x.id === id); return p.menu ?? p.name; };

export default function About() {
  return (
    <>
      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">Based in Lahore, working on the whole thing</h2>
        <div>
          <p className="lead">{site.name} works from {site.place}. The job starts with what your business needs to do, and ends when it is online and people are using it.</p>
          <p>That covers the database, the server, the screens people touch, payments, and putting it on the internet. The projects on this page range from a restaurant kitchen to a Hajj agency, and each one was shaped around how that business already works.</p>
        </div>
      </section>
      <section className="skills" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Tools, and where they were used</h2>
        <div>
          <dl className="tools">
            {tools.map(([tool, ids]) => (
              <div key={tool}>
                <dt>{tool}</dt>
                <dd>{ids.map((id) => <a key={id} href={pageOf(id)}>{short(id)}</a>)}</dd>
              </div>
            ))}
          </dl>
          <p><b>Also used:</b> {alsoUsed.join(', ')}.</p>
          <p><b>Learning now:</b> {learning.join(', ')}.</p>
        </div>
      </section>
      <section className="questions" id="questions" aria-labelledby="questions-title">
        <h2 id="questions-title">Questions before you write</h2>
        <div>
          {questions.map(([q, a], i) => <details key={q} name="questions" open={i === 0 || undefined}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </>
  );
}
