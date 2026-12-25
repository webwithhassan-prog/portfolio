// Stop everything that moves these boxes, also what is still waiting to start.
// gsap.killTweensOf misses that last kind in 3.15.0: once any animation has used
// `overwrite`, staggered ones that have not begun yet survive it.
import { gsap } from 'gsap';

export const halt = (boxes) => gsap.getTweensOf(boxes).forEach((tween) => tween.kill());
