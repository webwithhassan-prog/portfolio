// A project that is not public yet shows a recording of itself. It plays once,
// from the start, each time its set comes up, and rests on its last frame.
export function playRecording(screen, on) {
  const film = screen.querySelector('video');
  if (!film) return;
  if (!on) { film.pause(); return; }
  film.currentTime = 0;
  film.play().catch(() => {}); // blocked or slow: the still picture under it stays
}
