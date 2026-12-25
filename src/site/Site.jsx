// Which page is this? The home page, one project, or a page that is not there.
import { projects } from './projects';
import Show from './Show.jsx';
import Quotes from './Quotes.jsx';
import Order from './Order.jsx';
import Work from './Work.jsx';
import Services from './Services.jsx';
import About from './About.jsx';
import Contact from './Contact.jsx';
import Foot from './Foot.jsx';
import Project from './Project.jsx';
import Top from './Top.jsx';
import Key from './Key.jsx';

function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to the list of projects</a>
      <main>
        <Show />
        <Quotes lines={['Someone opens your site on a phone.', 'They find it. They choose it. They pay for it.', 'And your side already knows.']} />
        <Order />
        <Work />
        <Quotes day lines={['Every business works in its own way. Its website should too.']} />
        <Services />
        <About />
        <Contact />
      </main>
      <Foot />
    </>
  );
}

function Missing() {
  return (
    <>
      <main className="missing" data-set>
        <Top />
        <div className="wall" /><div className="sun" />
        <h1>This page is not here</h1>
        <p className="lead">The address may have a typing mistake, or the page has moved.</p>
        <Key href="/">Go to the home page</Key>
      </main>
      <Foot />
    </>
  );
}

export default function Site({ page }) {
  if (page === 'home') return <Home />;
  return projects.some((p) => p.id === page) ? <Project id={page} /> : <Missing />;
}
