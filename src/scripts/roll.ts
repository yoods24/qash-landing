import gsap from 'gsap';
import { rp } from '../pricing';

export const digits = (text: string | null) => Number((text ?? '').replace(/\D/g, ''));

/** Counts an amount up or down to its new value, from what it shows now unless told otherwise. */
export function roll(el: Element, to: number, from = digits(el.textContent)) {
  gsap.killTweensOf(el);
  el.textContent = rp(to);
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.textContent = rp(from);
  gsap.to(el, {
    duration: 0.6,
    ease: 'power3.out',
    onUpdate() { el.textContent = rp(Math.round((from + (to - from) * this.ratio) / 1000) * 1000); },
    onComplete() { el.textContent = rp(to); },
  });
}
