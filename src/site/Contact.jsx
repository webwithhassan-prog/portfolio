// The last set: the same wall, the same sun, and a sheet of paper to write on.
// What is written stays in the tab (`draft`), so a look at another page loses nothing.
import { useEffect, useState } from 'react';
import Key from './Key.jsx';
import { site } from './site';
import { services } from './details';
import { projects } from './projects';
import { trades } from './trades';
import { onAsk } from './ask';

const empty = { name: '', email: '', message: '', kind: '', like: '' };
const kinds = [...services.map(([name]) => name), 'Not sure yet'];
const nameOf = (id) => (trades.find((t) => t.id === id) ?? projects.find((p) => p.id === id))?.name ?? '';
const draft = {
  read() { try { return JSON.parse(sessionStorage.draft); } catch { return null; } },
  keep(form) { try { sessionStorage.draft = JSON.stringify(form); } catch { /* private window: it is only a help */ } },
  clear() { try { sessionStorage.removeItem('draft'); } catch { /* the same */ } },
};

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [trap, setTrap] = useState(false); // people never see this box, programs that send spam tick it
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed
  const [copied, setCopied] = useState(false);
  const put = (more) => { setForm((f) => { const next = { ...f, ...more }; draft.keep(next); return next; }); setStatus((s) => (s === 'sending' ? s : 'idle')); };
  const change = (e) => put({ [e.target.name]: e.target.value });

  // The page is made without knowing the visitor, so the draft and the project
  // they come from (?like=...) are filled in once it is awake.
  useEffect(() => {
    const like = nameOf(new URLSearchParams(window.location.search).get('like'));
    const old = draft.read();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (like || old) setForm((f) => ({ ...f, ...old, ...(like && { like }) }));
    if (window.location.search.includes('like=')) window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    return onAsk((kind) => put({ kind }));
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const { name, email, message, kind, like } = form;
    try {
      const answer = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: site.formKey, subject: `Project message from ${name}`, from_name: name, name, email, message, ...(kind && { about: kind }), ...(like && { came_from: like }), botcheck: trap }),
      });
      if (!(await answer.json()).success) throw new Error('not accepted');
      setStatus('sent');
      setForm(empty);
      draft.clear();
    } catch { setStatus('failed'); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* the address can still be read */ }
  };

  return (
    <section className="write" id="contact" aria-labelledby="contact-title">
      <div className="wall" /><div className="sun" />
      <div className="write-words">
        <h2 id="contact-title">What do you want to build?</h2>
        <p className="lead">A few lines are enough: what your business does, and what the site should do for it. We usually reply within a day.</p>
        {site.whatsapp && <p><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Write on WhatsApp</a></p>}
        {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a> <button type="button" className="quiet" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></p>}
      </div>
      <form className="paper" onSubmit={send}>
        {form.like && <p className="like"><span>You came from <b>{form.like}</b></span><button type="button" onClick={() => put({ like: '' })}>Leave out</button></p>}
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required value={form.name} onChange={change} />
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        <fieldset>
          <legend>What is it about? <span>You can skip this</span></legend>
          {kinds.map((k) => <label key={k}><input type="radio" name="kind" value={k} checked={form.kind === k} onChange={change} /><span>{k}</span></label>)}
        </fieldset>
        <label htmlFor="message">Your project</label>
        <textarea id="message" name="message" rows="5" required value={form.message} onChange={change} />
        <input className="trap" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" checked={trap} onChange={(e) => setTrap(e.target.checked)} />
        <Key disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</Key>
        <p className="answer" role="status">
          {status === 'sent' && 'Your message has arrived. We usually reply within a day.'}
          {status === 'failed' && 'The message did not go through. Your text is still here: check the connection and send it again.'}
        </p>
        <p className="where">It goes to our inbox through Web3Forms.</p>
      </form>
    </section>
  );
}
