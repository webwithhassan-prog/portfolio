// One card can be open; it closes with Escape, another press, or `reset` changing.
import { useEffect, useState } from 'react';
import { lift, putBack } from './motion/lift';

export function useOpenCard(root, reset) {
  const [open, setOpen] = useState(null);
  const [seen, setSeen] = useState(reset);
  if (seen !== reset) { setSeen(reset); setOpen(null); }

  useEffect(() => {
    if (!open) return undefined;
    const box = root.current.querySelector(`[data-lift="${open}"]`);
    lift(box, root.current.querySelector('[data-scene]'));
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !box.contains(e.target)) setOpen(null);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => {
      putBack(box);
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', close);
    };
  }, [open, root]);
  return [open, (id) => setOpen((was) => (was === id ? null : id))];
}
