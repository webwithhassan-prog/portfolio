// What somebody has written in the form, kept in the tab until it is sent.
export const draft = {
  read() { try { return JSON.parse(sessionStorage.draft); } catch { return null; } },
  keep(form) { try { sessionStorage.draft = JSON.stringify(form); } catch { /* private window: it is only a help */ } },
  clear() { try { sessionStorage.removeItem('draft'); } catch { /* the same */ } },
};

// Words written before the script arrived would be wiped when React takes over
// the form. So they go into the draft first, and the form takes them from there.
export function keepTyped(form) {
  if (!form) return;
  const typed = Object.fromEntries(['name', 'email', 'message', 'kind'].map((k) => [k, form.elements[k].value]).filter(([, v]) => v));
  if (Object.keys(typed).length) draft.keep({ ...draft.read(), ...typed });
}
