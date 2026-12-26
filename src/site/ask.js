// "Ask for this" anywhere on the page fills in the form at the end of it.
const NAME = 'ask-for';
export const ask = (what) => window.dispatchEvent(new CustomEvent(NAME, { detail: what }));
export const onAsk = (hear) => {
  const listen = (e) => hear(e.detail);
  window.addEventListener(NAME, listen);
  return () => window.removeEventListener(NAME, listen);
};
