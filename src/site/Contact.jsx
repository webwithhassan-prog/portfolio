// The last set: the same wall, the same sun, and a sheet of paper to write on.
import { useState } from 'react';
import Key from './Key.jsx';
import { site } from './site';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed
  const [copied, setCopied] = useState(false);
  const change = (e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); if (status !== 'sending') setStatus('idle'); };

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const answer = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: site.formKey, subject: `Project message from ${form.name}`, from_name: form.name, ...form }),
      });
      if (!(await answer.json()).success) throw new Error('not accepted');
      setStatus('sent');
      setForm(empty);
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
        <p className="lead">A few lines are enough: what your business does, and what the site should do for it. You usually get a reply within a day.</p>
        {site.whatsapp && <p><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Write on WhatsApp</a></p>}
        {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a> <button type="button" className="quiet" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></p>}
      </div>
      <form className="paper" onSubmit={send}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required value={form.name} onChange={change} />
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        <label htmlFor="message">Your project</label>
        <textarea id="message" name="message" rows="5" required value={form.message} onChange={change} />
        <Key disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</Key>
        <p className="answer" role="status">
          {status === 'sent' && 'Your message has arrived. Expect a reply within a day.'}
          {status === 'failed' && 'The message did not go through. Your text is still here: check the connection and send it again.'}
        </p>
      </form>
    </section>
  );
}
