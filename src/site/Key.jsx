// The main button: an Enter key. With `href` it goes somewhere, without it sends the form.
import { press } from './motion/press';

export default function Key({ href, children, away, disabled }) {
  const cap = (
    <span className="cap">
      {children}
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 5v6a3 3 0 0 1-3 3H5" /><path d="m9 10-4 4 4 4" />
      </svg>
    </span>
  );
  if (!href) return <button className="key" type="submit" disabled={disabled} {...press}>{cap}</button>;
  return <a className="key" href={href} {...press} {...(away ? { target: '_blank', rel: 'noopener' } : {})}>{cap}</a>;
}
