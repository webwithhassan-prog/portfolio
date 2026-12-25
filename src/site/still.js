// Has the visitor asked for less movement? The page made at build time always
// starts as the moving one; the browser corrects that before anything moves.
import { useSyncExternalStore } from 'react';

const wish = () => window.matchMedia('(prefers-reduced-motion: reduce)');
const listen = (changed) => {
  const w = wish();
  w.addEventListener('change', changed);
  return () => w.removeEventListener('change', changed);
};
export const useStill = () => useSyncExternalStore(listen, () => wish().matches, () => false);
