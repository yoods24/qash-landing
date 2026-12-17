// GSAP motion: headline reveals (SplitText), and the photo scenes (a kitchen ticket, an order pad, a floor plan, theme presets). Everything lives in one
// gsap.matchMedia() context so a page change can revert it all.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrollToPlugin);

let mm: gsap.MatchMedia | undefined;
let splits: SplitText[] = [];
let generation = 0;
let swooshObserver: ResizeObserver | undefined;

const showSplits = () => document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => (el.style.visibility = 'visible'));

/** Kills everything from the previous page; view transitions keep this JS context alive between pages. */
export function resetMotion() {
  generation++;
  swooshObserver?.disconnect();
  swooshObserver = undefined;
  splits.forEach((s) => s.revert());
  splits = [];
  mm?.revert();
  mm = undefined;
  ScrollTrigger.killAll();
}

const conditions = { ok: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' };

export async function initMotion() {
  resetMotion();
  const token = generation;
  showcase();

  // Everything that does not depend on text layout starts at once, so the hero video never waits for fonts.
  mm = gsap.matchMedia();
  mm.add(conditions, (ctx) => {
    const ok = Boolean(ctx.conditions?.ok);
    heroIntro(ok);
    if (!ok) {
      photoScenesStatic();
      return;
    }
    collage();
    photoReveals();
    parallax();
    photoScenes();
  });
  mm.add(conditions.ok, openings);
  // The same windows as Story.astro.
  mm.add(`(min-width: 901px) and (min-height: 621px) and (scripting: enabled) and ${conditions.ok}`, () => stories(false));
  mm.add(`(min-height: 321px) and (scripting: enabled) and ((max-width: 900px) or (max-height: 620px)) and ${conditions.ok}`, () => stories(true));

  // Line splitting and the swoosh position must see the final fonts, otherwise lines break in the wrong places.
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  if (token !== generation) return;
  mm.add(conditions, (ctx) => {
    if (ctx.conditions?.ok) headlines();
    else showSplits();
  });
  placeSwoosh();
  // After measuring, refresh() can put the page back where the visitor was on the previous one; keep it where it is.
  const y = scrollY;
  ScrollTrigger.refresh();
  if (scrollY !== y) scrollTo({ top: y, behavior: 'instant' });
}

/** A feature page's opening (Opening.astro): the laptop turns straight while it scrolls into view, and the phone in
 *  front of it drifts a little slower than the page. Both follow the scroll. */
function openings() {
  gsap.utils.toArray<HTMLElement>('[data-opening]').forEach((el) => {
    const laptop = el.querySelector('[data-moves]');
    const phone = el.querySelector('[data-drift]');
    gsap.fromTo(laptop, { rotationY: -15 }, { rotationY: 0, ease: 'none', scrollTrigger: { trigger: laptop, start: 'top bottom', end: 'center center', scrub: true } });
    if (phone) gsap.fromTo(phone, { y: -20 }, { y: 20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** A scroll story (Story.astro). Its stops are every step with the whole screen showing, and then each of that step's
 *  points. The page never rests between two stops: it goes on to the next one in the direction of the scroll. Passing a
 *  third of the way there already opens that point, marks its spot, and sends the screen to it (CSS transitions).
 *  On a wide window the screen moves inside its device. In a small one (`compact`) the whole device moves, until the spot
 *  fills the stage. Under a finger the stops there are the browser's own snap points (Story.astro). */
function stories(compact: boolean) {
  const native = compact && matchMedia('(pointer: coarse)').matches;
  const stop = new AbortController();
  gsap.utils.toArray<HTMLElement>('[data-story]').forEach((story) => {
    const steps = [...story.querySelectorAll<HTMLElement>('[data-step]')].map((el) => {
      const cam = el.querySelector<HTMLElement>('.frame-cam')!; // every step has points, so every device has one
      const mover = compact ? el.querySelector<HTMLElement>('.dolly')! : cam;
      const rings = [...el.querySelectorAll<HTMLElement>('.frame-spot')];
      const layers = [...el.querySelectorAll<HTMLElement>('.frame-layer')];
      const points = [...el.querySelectorAll<HTMLElement>('[data-point]')];
      const spots = rings.map((r) => {
        const [l, t, w, h] = (compact ? r.dataset.small : r.dataset.at)!.split(',').map(Number);
        Object.assign(r.style, { left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });
        return { l, t, w, h };
      });
      // Near enough to read a spot, with some screen around it, and never past the screen's edges.
      const inside = () => spots.map(({ l, t, w, h }) => {
        const z = Math.max(1, Math.min(86 / w, 72 / h, 2.5));
        const edge = (at: number) => gsap.utils.clamp(100 - 100 * z, 0, 50 - at * z);
        return { z, transform: `translate(${edge(l + w / 2)}%, ${edge(t + h / 2)}%) scale(${z})` };
      });
      // The same for the whole device on its stage: the spot in the middle and nearly as wide as the stage, but hardly
      // larger than in the app, and an edge of the device never further in than where it stood.
      const across = () => {
        const stage = mover.parentElement!;
        const frame = cam.parentElement!;
        const app = el.querySelector('[data-screen="phone"]') ? 390 : 1920; // the width of the screen in the app
        const [W, H, w, h] = [stage.clientWidth, stage.clientHeight, cam.offsetWidth / 100, cam.offsetHeight / 100];
        const [x, y] = [frame.offsetLeft + frame.clientLeft, frame.offsetTop + frame.clientTop];
        return spots.map((s) => {
          const z = Math.max(1, Math.min((W - 40) / (s.w * w), (H - 56) / (s.h * h), (1.15 * app) / cam.offsetWidth));
          const place = (room: number, size: number, from: number, at: number) => {
            const to = room / 2 - from - at * z;
            const ends = [room - 20 - from - size * z, 20 - from];
            return gsap.utils.clamp(Math.min(...ends), Math.max(...ends), to);
          };
          const tx = place(W, mover.offsetWidth, mover.offsetLeft, x + (s.l + s.w / 2) * w);
          const ty = place(H, mover.offsetHeight, mover.offsetTop, y + (s.t + s.h / 2) * h);
          return { z, transform: `translate(${tx}px, ${ty}px) scale(${z})` };
        });
      };
      const picks = points.map((p) => p.querySelector<HTMLButtonElement>('.pick')!);
      picks.forEach((b) => (b.hidden = false));
      return { el, mover, rings, layers, points, picks, look: compact ? across : inside, views: [] as ReturnType<typeof inside> };
    });
    const stops = steps.flatMap((step) => [-1, ...step.points.keys()].map((point) => ({ step, point, y: 0 })));
    let now = -1;
    let zone = 0; // how near the first and last stop already pull the page in

    const measure = () => {
      const panel = steps[0].el.querySelector<HTMLElement>('[data-panel]')!;
      const view = panel.offsetHeight;
      const bar = parseFloat(getComputedStyle(panel).top);
      zone = view * 0.18;
      steps.forEach((s) => (s.views = s.look()));
      stops.forEach((s) => {
        const gap = view * parseFloat(getComputedStyle(s.step.el).getPropertyValue('--gap'));
        s.y = s.step.el.getBoundingClientRect().top + scrollY - bar + (s.point + 1) * gap;
      });
    };
    const show = (to: number) => {
      if (to === now) return;
      now = to;
      steps.forEach((step) => {
        const first = stops.findIndex((s) => s.step === step);
        const open = Math.min(to - first, step.points.length) - 1; // steps already covered keep their last point
        step.mover.style.transform = step.views[open]?.transform ?? '';
        if (step.views[open]) step.mover.style.setProperty('--z', String(step.views[open].z));
        step.layers.forEach((l, i) => l.classList.toggle('on', String(i) === step.rings[open]?.dataset.layer));
        step.points.forEach((p, i) => {
          p.classList.toggle('on', i === open);
          step.rings[i]?.classList.toggle('on', i === open);
          step.picks[i].setAttribute('aria-expanded', String(i === open));
        });
      });
    };
    const follow = () => {
      const y = scrollY;
      let k = Math.max(now, 0);
      while (stops[k + 1] && y > stops[k].y + (stops[k + 1].y - stops[k].y) * 0.35) k++;
      while (k && y < stops[k].y - (stops[k].y - stops[k - 1].y) * 0.35) k--;
      show(k);
    };
    const go = (to: number) => {
      if (native) scrollTo({ top: stops[to].y, behavior: 'smooth' }); // snap points pull at a scroll that is set frame by frame
      else gsap.to(window, { scrollTo: { y: stops[to].y, autoKill: true }, duration: 0.5, ease: 'power3.out', overwrite: true });
    };

    ScrollTrigger.create({
      start: () => (measure(), stops[0].y - zone),
      end: () => stops[stops.length - 1].y + zone,
      onUpdate: follow,
      onRefresh: () => ((now = -1), follow()), // the window may have another size, and the views with it
      onToggle: (self) => compact && document.body.classList.toggle('in-story', self.isActive),
      snap: native ? undefined : {
        snapTo: (at, self) => {
          const { start, end, direction } = self!;
          const y = start + at * (end - start);
          const next = direction > 0 ? stops.find((s) => s.y > y - 24) : stops.findLast((s) => s.y < y + 24);
          return next ? (next.y - start) / (end - start) : at; // past the first or the last stop the page is free
        },
        inertia: false,
        delay: 0.04,
        duration: { min: 0.2, max: 0.5 },
        ease: 'power3.out',
      },
    });

    steps.forEach((step, n) => step.picks.forEach((b, i) => b.addEventListener('click', () => go(stops.findIndex((s) => s.step === steps[n] && s.point === i)), stop)));
    // By keyboard the focus can land on a point that is closed, or in a step that another one covers: go there.
    story.addEventListener('focusin', (e) => {
      const t = e.target as HTMLElement;
      const step = steps.find((s) => s.el.contains(t));
      if (!step || !t.matches(':focus-visible')) return;
      const point = step.picks.indexOf(t as HTMLButtonElement);
      if (point >= 0 || stops[now].step !== step) go(stops.findIndex((s) => s.step === step && s.point === point));
    }, stop);
  });
  return () => {
    stop.abort();
    document.querySelectorAll('[data-story] .on').forEach((el) => el.classList.remove('on'));
    document.querySelectorAll('[data-story] :is(.dolly, .frame-cam)').forEach((el) => el.removeAttribute('style'));
    document.body.classList.remove('in-story');
    document.querySelectorAll<HTMLButtonElement>('[data-story] .pick').forEach((b) => (b.hidden = true));
  };
}

/** How much larger than its frame a photo is drawn: a parallax photo is scaled just enough for its drift (data-parallax,
 *  percent of the frame either way) never to show an edge, so a 5 becomes 1.1 and nothing more is cropped. */
const baseScale = (img: Element) => {
  const amount = Math.abs(Number(img.closest<HTMLElement>('[data-parallax]')?.dataset.parallax));
  return amount ? 1 + amount / 50 : 1;
};

/** The hero video as a blob, kept for later visits to the home page. Safari only plays a plain URL from a host that
 *  answers range requests, and Cloudflare's static assets do not. */
let heroLoop: Promise<string> | undefined;
const loadHeroLoop = (url: string) =>
  (heroLoop ??= fetch(url)
    .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(`${r.status} ${url}`))))
    .then((b) => URL.createObjectURL(b))
    .catch((err) => { heroLoop = undefined; throw err; }));

/** Plays the hero video while the hero is on screen, from the frame its poster shows. If it cannot load or play (a phone
 *  saving power), the poster stays. */
function heroVideo(hero: HTMLElement, video: HTMLVideoElement) {
  video.muted = true; // the attribute alone does not count on a page the router swapped in, and sound blocks autoplay
  let seen = false;
  new IntersectionObserver(async ([e]) => {
    seen = e.isIntersecting;
    if (!seen) return video.pause();
    try {
      if (!video.src) {
        const src = await loadHeroLoop(video.dataset.src!);
        if (!video.src) { video.src = src; video.currentTime = 1.5; }
      }
      if (seen) await video.play();
    } catch {}
  }).observe(hero);
}

/** Home hero: the video wipes open from the right edge and settles, and the drawn wing curve underlines the promise. */
function heroIntro(ok: boolean) {
  const hero = document.querySelector<HTMLElement>('.vh');
  if (!hero) return;
  const media = hero.querySelector<HTMLElement>('.vh-media');
  const video = hero.querySelector<HTMLVideoElement>('.vh-video');
  const path = hero.querySelector<SVGPathElement>('.swoosh path');
  const swoosh = hero.querySelector<SVGElement>('.swoosh');
  const tags = hero.querySelectorAll<HTMLElement>('.vh-tag span');
  // Inline values beat the stylesheet's pre-intro state (the video waiting behind its wipe).
  gsap.set(media, { clipPath: 'inset(0% 0% 0% 100%)' });
  if (!ok) {
    gsap.set(media, { clipPath: 'inset(0% 0% 0% 0%)' });
    gsap.set(swoosh, { opacity: 1 });
    return;
  }
  if (video) heroVideo(hero, video);
  const tl = gsap.timeline({ delay: 0.05 });
  tl.to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' }, 0);
  if (video) tl.fromTo(video, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: 'expo.out' }, 0);
  // The undrawn stroke would still show its two round caps as dots, so the curve only appears as it starts drawing.
  if (path) tl.set(swoosh, { opacity: 1 }, 0.9).fromTo(path, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.95, ease: 'power2.inOut' }, 0.9);
  if (tags.length) tl.fromTo(tags, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, 1.05);
}

/** Sits the swoosh under the marked word wherever the headline wraps. The word's horizontal extent comes from its text
 *  (SplitText rewraps it, so the <em> itself has no box); the baseline comes from the line block around it, which the
 *  words' rise animation never moves. */
function placeSwoosh() {
  const title = document.querySelector<HTMLElement>('.vh-title');
  const swoosh = title?.querySelector<SVGElement>('.swoosh');
  const h1 = title?.querySelector<HTMLElement>('h1');
  if (!title || !swoosh || !h1) return;
  const place = () => {
    // SplitText leaves an empty copy of the <em> at the end of the previous line when the word wraps: take the one with text.
    const mark = Array.from(title.querySelectorAll<HTMLElement>('.vh-mark')).find((el) => el.textContent?.trim());
    if (!mark) return;
    const range = document.createRange();
    range.selectNodeContents(mark);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
    const text = document.createTreeWalker(mark, NodeFilter.SHOW_TEXT).nextNode();
    let line = text?.parentElement ?? null;
    while (line && line !== h1 && getComputedStyle(line).display !== 'block') line = line.parentElement;
    if (!rects.length || !line) return;
    const box = title.getBoundingClientRect();
    const left = Math.min(...rects.map((r) => r.left));
    const right = Math.max(...rects.map((r) => r.right));
    const size = parseFloat(getComputedStyle(h1).fontSize);
    const w = right - left;
    Object.assign(swoosh.style, {
      fontSize: `${size}px`,
      left: `${left - box.left - w * 0.02}px`,
      top: `${line.getBoundingClientRect().bottom - box.top - size * 0.1}px`,
      width: `${w * 1.06}px`,
      height: `${size * 0.36}px`,
    });
  };
  place();
  swooshObserver = new ResizeObserver(() => requestAnimationFrame(place));
  swooshObserver.observe(title);
}

/** Home collage: colour blocks slide open, photo tiles unveil upwards one after another, captions settle last. */
function collage() {
  const grid = document.querySelector<HTMLElement>('.amp-grid');
  if (!grid) return;
  const tiles = gsap.utils.toArray<HTMLElement>('.amp-tile', grid);
  const blocks = gsap.utils.toArray<HTMLElement>('.amp-block', grid);
  const caps = gsap.utils.toArray<HTMLElement>('.amp-cap', grid);
  const imgs = tiles.map((t) => t.querySelector('img')).filter(Boolean);
  const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 78%', once: true } });
  tl.fromTo(blocks, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power3.inOut', stagger: 0.14, clearProps: 'clipPath' }, 0);
  tl.fromTo(tiles, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut', stagger: 0.11, clearProps: 'clipPath' }, 0.1);
  tl.fromTo(imgs, { scale: (_i: number, el: Element) => baseScale(el) * 1.25 }, { scale: (_i: number, el: Element) => baseScale(el), duration: 1.6, ease: 'expo.out', stagger: 0.11 }, 0.1);
  tl.fromTo(caps, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.09 }, 0.75);
}

/** Any other photo marked data-photo-reveal unveils upwards as it enters the viewport (at once if already on screen). */
function photoReveals() {
  gsap.utils.toArray<HTMLElement>('[data-photo-reveal]').forEach((fig) => {
    const img = fig.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 88%', once: true } });
    tl.fromTo(fig, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' }, 0);
    if (img) tl.fromTo(img, { scale: baseScale(img) * 1.2 }, { scale: baseScale(img), duration: 1.6, ease: 'expo.out' }, 0);
  });
}

/** Photos marked data-parallax drift inside their frame while they cross the viewport. */
function parallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((fig) => {
    const img = fig.querySelector('img');
    const amount = Number(fig.dataset.parallax) || 6;
    if (!img) return;
    gsap.set(img, { scale: baseScale(img) });
    gsap.fromTo(img, { yPercent: -amount }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** Big headings: each line masked, words rising from below, once, as the heading scrolls into view. */
function headlines() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const split = SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        el.style.visibility = 'visible';
        // Headings are set tighter than the typeface's descenders, so a mask the height of its line cuts the g and j.
        self.masks.forEach((m) => Object.assign((m as HTMLElement).style, { paddingBottom: '0.18em', marginBottom: '-0.18em' }));
        return gsap.from(self.words, {
          yPercent: 125,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.035,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
    splits.push(split);
  });
}

/** The home page carousel of photo scenes (index.astro, .showcase): a scroll-snap track that GSAP scrolls slide by
 *  slide, every 7 seconds while it is on screen and nobody is hovering or focused on it, and after a longer rest once
 *  someone has used the dashes; a native swipe or keyboard scroll keeps the dots in step. Reduced motion: no
 *  auto-advance, the controls jump. Bound once per page, outside the motion context. */
function showcase() {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root || root.dataset.bound) return;
  root.dataset.bound = '1';
  const track = root.querySelector<HTMLElement>('.track');
  const slides = gsap.utils.toArray<HTMLElement>('.slide', root);
  const dots = gsap.utils.toArray<HTMLButtonElement>('.dots button', root);
  if (!track || slides.length < 2) return;
  let i = 0;
  let moving = false;
  let timer: gsap.core.Tween | undefined;
  const reduced = () => matchMedia(conditions.reduce).matches;
  const mark = () => dots.forEach((d, j) => d.setAttribute('aria-current', String(j === i)));
  // A slide's photo loads lazily and a slide to the right is outside the viewport, so the one the track is about to
  // show is asked for ahead of time; otherwise it arrives as a blank dark panel.
  const warm = (j: number) =>
    slides[gsap.utils.wrap(0, slides.length, j)].querySelectorAll<HTMLImageElement>('.ps-img img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
  const later = (delay: number) => {
    timer?.kill();
    warm(i + 1);
    if (reduced() || root.matches(':hover, :focus-within')) return;
    timer = gsap.delayedCall(delay, () => go(i + 1));
  };
  const go = (to: number, delay = 7) => {
    i = gsap.utils.wrap(0, slides.length, to);
    warm(i);
    mark();
    moving = true;
    // Snapping fights a scripted scroll, so it rests until the slide has arrived.
    track.style.scrollSnapType = 'none';
    gsap.to(track, {
      scrollTo: { x: slides[i].offsetLeft },
      duration: reduced() ? 0 : 0.9,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => { track.style.scrollSnapType = ''; moving = false; later(delay); },
    });
  };
  track.addEventListener('scroll', () => {
    if (moving) return;
    const j = Math.round(track.scrollLeft / track.clientWidth);
    if (j !== i) { i = j; mark(); later(14); }
  }, { passive: true });
  dots.forEach((d, j) => {
    d.addEventListener('click', () => go(j, 14));
    d.addEventListener('pointerenter', () => d.classList.add('active'));
    d.addEventListener('pointerleave', () => d.classList.remove('active'));
  });
  root.addEventListener('pointerenter', () => timer?.kill());
  root.addEventListener('pointerleave', () => later(7));
  root.addEventListener('focusin', () => timer?.kill());
  root.addEventListener('focusout', () => later(7));
  ScrollTrigger.create({ trigger: root, start: 'top 80%', end: 'bottom 20%', onToggle: (self) => (self.isActive ? later(7) : timer?.kill()) });
  addEventListener('resize', () => { if (track.isConnected) track.scrollTo({ left: slides[i].offsetLeft }); });
}

/** The ticket vignette: 0:00 to 4:49 while the order moves Baru, Disiapkan, Siap, then it starts over. */
function ticket(scene: HTMLElement, animate: boolean) {
  const timer = scene.querySelector<HTMLElement>('.ticket-timer');
  const stages = gsap.utils.toArray<HTMLElement>('.ticket-stages li', scene);
  if (!timer || stages.length !== 3) return;
  const clock = { s: 0 };
  const write = () => {
    const s = Math.round(clock.s);
    timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };
  const stage = (i: number) =>
    stages.forEach((el, j) => {
      el.classList.toggle('is-active', j === i);
      el.classList.toggle('is-done', j < i);
    });
  if (!animate) {
    clock.s = 289;
    write();
    stage(2);
    return;
  }
  const reset = () => {
    clock.s = 0;
    write();
    stage(0);
  };
  reset();
  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 1.4,
    onRepeat: reset,
    scrollTrigger: { trigger: scene, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  tl.to(clock, { s: 289, duration: 6.5, ease: 'none', onUpdate: write }, 0);
  tl.call(() => stage(1), [], 2.3);
  tl.call(() => stage(2), [], 4.9);
  tl.to({}, { duration: 6.5 }, 0);
}

/** The order pad: an order for table T4 taken on the phone in the photo. Each tap on the phone flies an item chip
 *  into the pad and the total follows; the order goes to the kitchen, comes back ready, is delivered, and the pad
 *  clears for the next table. Without motion the markup already shows the delivered order, so this is never called. */
function orderPad(scene: HTMLElement) {
  const rows = gsap.utils.toArray<HTMLElement>('.pad-rows li', scene);
  const chips = gsap.utils.toArray<HTMLElement>('.chip', scene);
  const screen = scene.querySelector<HTMLElement>('.ps-screen');
  const dot = scene.querySelector<HTMLElement>('.ps-mark i');
  const status = scene.querySelector<HTMLElement>('.pad-status');
  const total = scene.querySelector<HTMLElement>('.pad-total');
  const sum = scene.querySelector<HTMLElement>('.pad-sum');
  const btn = scene.querySelector<HTMLElement>('.pad-btn');
  const fill = scene.querySelector<HTMLElement>('.pad-btn i');
  const label = scene.querySelector<HTMLElement>('.pad-btn-label');
  if (!screen || !status || !total || !sum || !btn || !fill || !label || !rows.length || rows.length !== chips.length) return;

  const money = { v: 0 };
  const write = () => (sum.textContent = `Rp${Math.round(money.v).toLocaleString('id-ID')}`);
  const state = (text: string, cls = '') => {
    status.textContent = text;
    status.className = `pad-status ${cls}`;
  };
  const say = (text: string) => {
    label.textContent = text;
    gsap.fromTo(label, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
  };
  const reset = () => {
    money.v = 0;
    write();
    state('Mencatat');
    label.textContent = 'Kirim ke dapur';
    btn.classList.remove('is-filled', 'is-done');
    gsap.set(rows, { opacity: 0, x: 16 });
    gsap.set(total, { opacity: 1, x: 0 });
    gsap.set(chips, { opacity: 0 });
    gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' });
  };
  /** Tap i: the marker on the phone blinks, the item's chip pops up there, flies to its row, and the row prints. The
   *  chips live in the panel, so both ends are measured in the panel's coordinates at the moment of the tap. */
  const tap = (i: number) => {
    const chip = chips[i];
    const row = rows[i];
    const box = chip.offsetParent?.getBoundingClientRect() ?? new DOMRect();
    const from = screen.getBoundingClientRect();
    const to = row.getBoundingClientRect();
    const tl = gsap.timeline();
    if (dot) tl.fromTo(dot, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'power2.out' }, 0);
    tl.fromTo(
      chip,
      { x: from.left + from.width / 2 - box.left - chip.offsetWidth / 2, y: from.top + from.height / 2 - box.top - chip.offsetHeight / 2, scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2.5)' },
      0,
    );
    tl.to(chip, { x: to.left - box.left, y: to.top - box.top, scale: 0.85, duration: 0.6, ease: 'power2.inOut' }, 0.4);
    tl.to(chip, { opacity: 0, duration: 0.15 }, 0.9);
    tl.fromTo(row, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' }, 0.85);
    const v = rows.slice(0, i + 1).reduce((a, r) => a + Number(r.dataset.price), 0);
    tl.to(money, { v, duration: 0.5, ease: 'power2.out', onUpdate: write }, 0.9);
  };

  reset();
  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 0.8,
    onRepeat: reset,
    scrollTrigger: { trigger: scene, start: 'top 72%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  // Taking the order: one tap per item, once the card has risen.
  rows.forEach((_, i) => tl.call(tap, [i], 1.9 + i * 1.1));
  // Sent: the button fills and the kitchen has it.
  const send = 1.9 + rows.length * 1.1 + 0.4;
  tl.to(fill, { scaleX: 1, duration: 0.55, ease: 'power3.inOut' }, send);
  tl.call(() => { btn.classList.add('is-filled'); say('Terkirim ke dapur'); state('Disiapkan', 'is-prep'); }, [], send + 0.25);
  // Ready: the board says so and the button asks for the delivery.
  const ready = send + 2.2;
  tl.set(fill, { transformOrigin: 'right center' }, ready);
  tl.to(fill, { scaleX: 0, duration: 0.45, ease: 'power3.inOut' }, ready);
  tl.call(() => { btn.classList.remove('is-filled'); say(`Antar ${rows.length} item`); state('Siap diantar', 'is-ready'); }, [], ready + 0.2);
  // Delivered.
  const done = ready + 1.9;
  tl.set(fill, { transformOrigin: 'left center' }, done);
  tl.call(() => btn.classList.add('is-done'), [], done);
  tl.to(fill, { scaleX: 1, duration: 0.55, ease: 'power3.inOut' }, done);
  tl.call(() => { btn.classList.add('is-filled'); say('Diantar'); state('Selesai'); }, [], done + 0.25);
  tl.to(rows, { opacity: 0.5, duration: 0.4 }, done + 0.25);
  // The pad clears for the next table.
  const clear = done + 1.7;
  tl.to([...rows, total], { opacity: 0, x: -12, duration: 0.3, ease: 'power2.in', stagger: 0.05 }, clear);
  tl.set(fill, { transformOrigin: 'right center' }, clear + 0.2);
  tl.to(fill, { scaleX: 0, duration: 0.4, ease: 'power2.inOut' }, clear + 0.2);
  tl.call(() => btn.classList.remove('is-filled'), [], clear + 0.3);
}

/** Photo scenes (PhotoScene.astro): the photo reveals in its own way per feature, the marker pops onto the screen,
 *  the card rises, the photo (and a card floating over it) drifts while the panel crosses the viewport, and the
 *  feature's vignette replays for as long as the panel is on screen. Both halves are keyed by the feature slug. */
type Reveal = (tl: gsap.core.Timeline, scene: HTMLElement, photo: HTMLElement) => void;

/** Kitchen: the photo wipes open from the right edge, as the home hero does. */
const wipe: Reveal = (tl, _scene, photo) =>
  tl.fromTo(photo, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath' }, 0);

/** Waiter: an iris opens from the phone's screen. */
const iris: Reveal = (tl, _scene, photo) => {
  const at = `at ${photo.style.getPropertyValue('--sx').trim()} ${photo.style.getPropertyValue('--sy').trim()}`;
  tl.fromTo(photo, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(110% ${at})`, duration: 1.4, ease: 'power3.inOut', clearProps: 'clipPath' }, 0);
};

/** Tables: a grid of shutters over the photo rolls up, starting from the one over the laptop, like the editor's grid. */
const tiles: Reveal = (tl, scene, photo) => {
  const media = photo.parentElement!;
  const grid = document.createElement('div');
  grid.className = 'ps-tiles';
  const cells = Array.from({ length: 12 }, () => grid.appendChild(document.createElement('i')));
  media.append(grid);
  const m = media.getBoundingClientRect();
  const r = scene.querySelector<HTMLElement>('.ps-screen')?.getBoundingClientRect() ?? m;
  const col = gsap.utils.clamp(0, 3, Math.floor(((r.left + r.width / 2 - m.left) / m.width) * 4));
  const row = gsap.utils.clamp(0, 2, Math.floor(((r.top + r.height / 2 - m.top) / m.height) * 3));
  tl.to(cells, { scaleY: 0, transformOrigin: 'top center', duration: 0.75, ease: 'power3.inOut', stagger: { each: 0.07, grid: [3, 4], from: row * 4 + col }, onComplete: () => grid.remove() }, 0.1);
};

/** Studio: the photo starts as the laptop's screen alone, in wireframe grey, then colours in and grows to fill the café. */
const expand: Reveal = (tl, scene, photo) => {
  const box = scene.querySelector<HTMLElement>('.ps-screen')?.style;
  if (!box) return wipe(tl, scene, photo);
  const [l, t, w, h] = [box.left, box.top, box.width, box.height].map(parseFloat);
  tl.fromTo(
    photo,
    { clipPath: `inset(${t}% ${100 - l - w}% ${100 - t - h}% ${l}% round 14px)`, filter: 'saturate(0.1) brightness(0.75)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', filter: 'saturate(1) brightness(1)', duration: 1.5, ease: 'power3.inOut', clearProps: 'clipPath,filter' },
    0,
  );
};

const reveals: Record<string, Reveal> = { 'layar-dapur': wipe, pelayan: iris, 'denah-meja': tiles, 'design-studio': expand, kasir: iris };
const replays: Record<string, (scene: HTMLElement) => void> = {
  'layar-dapur': (scene) => ticket(scene, true),
  pelayan: orderPad,
  'denah-meja': floorPlan,
  'design-studio': presets,
  reservasi: bookings,
  kasir: register,
};

function photoScenes() {
  document.querySelectorAll<HTMLElement>('[data-photo-scene]').forEach((scene) => {
    const kind = scene.dataset.photoScene ?? '';
    const photo = scene.querySelector<HTMLElement>('.ps-photo');
    const img = scene.querySelector<HTMLElement>('.ps-img img');
    const mark = scene.querySelector<HTMLElement>('.ps-mark');
    const card = scene.querySelector<HTMLElement>('.ps-card');
    if (photo) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top 72%', once: true } });
      (reveals[kind] ?? wipe)(tl, scene, photo);
      if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.9, ease: 'expo.out' }, 0);
      if (mark) tl.fromTo(mark, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' }, 1);
      if (card) tl.fromTo(card, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.8);
      const drift = () => ({ ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(photo, { yPercent: -2.5 }, { yPercent: 2.5, ...drift() });
      // Only a card floating over the photo drifts; one under the copy stays with its text.
      if (card && card.parentElement?.classList.contains('ps-panel')) gsap.fromTo(card, { yPercent: 10 }, { yPercent: -10, ...drift() });
    }
    replays[kind]?.(scene);
  });
}

/** Reduced motion: the cards' markup already shows a finished state; only the kitchen ticket is written by script. */
function photoScenesStatic() {
  document.querySelectorAll<HTMLElement>('[data-photo-scene="layar-dapur"]').forEach((scene) => ticket(scene, false));
}

/** The floor plan: one evening on the ground floor. Tables change status one event at a time, the count of busy
 *  tables follows, and the note under the plan says what just happened. Then the evening starts over. */
function floorPlan(scene: HTMLElement) {
  const tables = new Map(gsap.utils.toArray<HTMLElement>('.plan-grid [data-t]', scene).map((el) => [el.dataset.t ?? '', el]));
  const note = scene.querySelector<HTMLElement>('.plan-note');
  const count = scene.querySelector<HTMLElement>('.plan-count b');
  const dot = scene.querySelector<HTMLElement>('.ps-mark i');
  if (!note || !count || !tables.size) return;
  const STATES = ['is-busy', 'is-bill', 'is-hold'];
  const set = (t: string, state: string) => {
    const el = tables.get(t);
    if (!el) return;
    el.classList.remove(...STATES);
    if (state) el.classList.add(state);
  };
  const recount = () => (count.textContent = String([...tables.values()].filter((el) => el.classList.contains('is-busy') || el.classList.contains('is-bill')).length));
  const event = (t: string, state: string, text: string) => {
    set(t, state);
    recount();
    note.textContent = text;
    gsap.fromTo(note, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    if (dot) gsap.fromTo(dot, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'power2.out' });
  };
  const reset = () => {
    tables.forEach((_, t) => set(t, ''));
    recount();
    note.textContent = 'Denah mengikuti pesanan yang sedang berjalan.';
  };
  reset();
  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    onRepeat: reset,
    scrollTrigger: { trigger: scene, start: 'top 72%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  const evening: [number, string, string, string][] = [
    [1.8, 'T4', 'is-busy', 'Tamu memindai QR di T4. Menu terbuka di ponselnya.'],
    [3.6, 'T2', 'is-busy', 'Pelayan mendudukkan empat tamu di T2.'],
    [5.4, 'T4', 'is-bill', 'T4 minta tagihan. Kasir menutupnya.'],
    [7.0, 'T4', '', 'T4 kosong lagi, siap untuk tamu berikutnya.'],
    [8.6, 'T6', 'is-hold', 'Reservasi pukul 19.00 menahan T6.'],
  ];
  evening.forEach(([t, table, state, text]) => tl.call(event, [table, state, text], t));
  tl.to({}, { duration: 0.1 }, 10.4);
}

/** Design Studio presets: the little site re-dresses itself with each preset in turn, the chip is pressed, and the
 *  save tick blinks once the look has settled. */
function presets(scene: HTMLElement) {
  const site = scene.querySelector<HTMLElement>('.site');
  const chips = gsap.utils.toArray<HTMLElement>('.presets li', scene);
  const saved = scene.querySelector<HTMLElement>('.studio-saved');
  const dot = scene.querySelector<HTMLElement>('.ps-mark i');
  if (!site || chips.length < 2) return;
  const pick = (i: number) => {
    site.dataset.preset = chips[i].dataset.preset ?? '';
    chips.forEach((c, j) => c.classList.toggle('is-active', i === j));
    gsap.fromTo(chips[i], { scale: 0.9 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
    if (dot) gsap.fromTo(dot, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'power2.out' });
    if (saved) gsap.fromTo(saved, { opacity: 0, x: 6 }, { opacity: 1, x: 0, duration: 0.35, delay: 0.8, ease: 'power2.out', overwrite: true });
  };
  if (saved) gsap.set(saved, { opacity: 0 });
  const tl = gsap.timeline({
    repeat: -1,
    scrollTrigger: { trigger: scene, start: 'top 72%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  chips.forEach((_, i) => tl.call(pick, [i], 1.6 + i * 2.6));
  tl.to({}, { duration: 0.1 }, 1.6 + chips.length * 2.6);
}

/** A pop for a status chip that has just changed. */
const pop = (el: HTMLElement) => gsap.fromTo(el, { scale: 0.8 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });

/** The day sheet (ReservationScene): a booking for 19:00 lands as new, is confirmed and its table held for the hour,
 *  then the guest arrives; then the sheet forgets it and the evening starts over. Without motion the markup already
 *  shows the arrived guest, so this is never called. */
function bookings(scene: HTMLElement) {
  const row = scene.querySelector<HTMLElement>('.rsv-new');
  const status = row?.querySelector<HTMLElement>('.rsv-status');
  const table = scene.querySelector<HTMLElement>('.rsv-table');
  const seat = scene.querySelector<HTMLElement>('.rsv-table-label');
  const count = scene.querySelector<HTMLElement>('.rsv-count');
  const dot = scene.querySelector<HTMLElement>('.ps-mark i');
  if (!row || !status || !table || !seat || !count) return;
  const state = (text: string, cls: string) => { status.textContent = text; status.className = `rsv-status ${cls}`; pop(status); };
  const hold = (text: string, cls: string) => { seat.textContent = text; table.className = `rsv-table ${cls}`; };
  const reset = () => {
    count.textContent = '2 reservasi';
    status.textContent = 'Baru';
    status.className = 'rsv-status is-new';
    hold('Meja T6 · kosong', '');
    gsap.set(row, { opacity: 0, x: 16 });
    gsap.set(table, { opacity: 0.55 });
  };
  reset();
  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 1.2,
    onRepeat: reset,
    scrollTrigger: { trigger: scene, start: 'top 72%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  // The booking comes in off the laptop.
  if (dot) tl.fromTo(dot, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'power2.out' }, 1.6);
  tl.to(row, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 1.7);
  tl.call(() => { count.textContent = '3 reservasi'; pop(count); }, [], 1.7);
  // Confirmed: the table is held for the hour.
  tl.call(() => { state('Dikonfirmasi', 'is-ok'); hold('Meja T6 · ditahan 19:00', 'is-held'); }, [], 3.5);
  tl.to(table, { opacity: 1, duration: 0.4 }, 3.5);
  // The guest arrives.
  tl.call(() => { state('Tiba', 'is-in'); hold('Meja T6 · terisi', 'is-seated'); }, [], 5.8);
  tl.to({}, { duration: 2 }, 5.8);
}

/** The register (PosScene): the sale prints line by line as the cashier taps, the total follows, cash lands, the
 *  change is counted, and the sale closes; then the next customer. Without motion the markup shows the closed sale. */
function register(scene: HTMLElement) {
  const rows = gsap.utils.toArray<HTMLElement>('.reg-rows li', scene);
  const status = scene.querySelector<HTMLElement>('.reg-status');
  const sum = scene.querySelector<HTMLElement>('.reg-sum');
  const tender = scene.querySelector<HTMLElement>('.reg-tender');
  const change = scene.querySelector<HTMLElement>('.reg-change');
  const back = scene.querySelector<HTMLElement>('.reg-back');
  const dot = scene.querySelector<HTMLElement>('.ps-mark i');
  if (!rows.length || !status || !sum || !tender || !change || !back) return;
  const cash = Number(tender.dataset.cash);
  const total = rows.reduce((a, r) => a + Number(r.dataset.price), 0);
  const money = { v: 0, c: 0 };
  const rp = (n: number) => `Rp${Math.round(n).toLocaleString('id-ID')}`;
  const reset = () => {
    money.v = 0;
    money.c = 0;
    sum.textContent = rp(0);
    back.textContent = rp(0);
    status.textContent = 'Terbuka';
    status.className = 'reg-status';
    gsap.set(rows, { opacity: 0, y: 8 });
    gsap.set([tender, change], { opacity: 0, y: 8 });
  };
  reset();
  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    onRepeat: reset,
    scrollTrigger: { trigger: scene, start: 'top 72%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
  });
  // One tap on the tablet per line; the total follows each one.
  rows.forEach((row, i) => {
    const at = 1.6 + i * 0.9;
    if (dot) tl.fromTo(dot, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'power2.out' }, at);
    tl.to(row, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, at);
    const v = rows.slice(0, i + 1).reduce((a, r) => a + Number(r.dataset.price), 0);
    tl.to(money, { v, duration: 0.5, ease: 'power2.out', onUpdate: () => (sum.textContent = rp(money.v)) }, at + 0.05);
  });
  // Cash lands, the change is counted, the sale closes.
  const pay = 1.6 + rows.length * 0.9 + 0.5;
  tl.to(tender, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, pay);
  tl.to(change, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, pay + 0.4);
  tl.to(money, { c: cash - total, duration: 0.6, ease: 'power2.out', onUpdate: () => (back.textContent = rp(money.c)) }, pay + 0.45);
  tl.call(() => { status.textContent = 'Lunas'; status.className = 'reg-status is-paid'; pop(status); }, [], pay + 1.1);
  tl.to({}, { duration: 1.8 }, pay + 1.1);
}
