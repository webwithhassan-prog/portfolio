// One project on its own page: its name rises, its parts swing in around the
// screen once, and a gust of wind moves the light.
import { makeWord } from './word';
import { makeCircle } from './circle';
import { gust } from './sunlight';
import { playRecording } from './recording';

export function makeSet(root) {
  const word = makeWord(root.querySelector('[data-word]'));
  const circle = makeCircle(root.querySelector('[data-scene]'), [...root.querySelectorAll('[data-fly]')]);
  delete root.dataset.waiting;
  word.enter(0.15);
  circle.enter();
  gust(root.querySelector('[data-sun]'));
  playRecording(root.querySelector('[data-screen]'), true);
  return () => { word.stop(); circle.stop(); };
}
