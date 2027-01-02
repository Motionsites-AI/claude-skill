// living.js: small helpers for living dashboards. No library. Copy what you need straight into the page's script and
// drop the word `export`, so the page also opens with a double click.
// Use glide for figures that change all the time and count for figures that change once: a figure that draw() writes
// every frame would overwrite count().
// MIT, MotionSites

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = t => 1 - (1 - t) ** 3;

// Glide a value towards its target, the same at every frame rate.
export const glide = (value, target, rate, dt) => value + (target - value) * (1 - Math.exp(-dt * rate));

// Count a number from a to b: count(el, 48.6, 49.3, {ms: 800, digits: 1}). Called again halfway, it carries on from
// the number on screen.
export function count(el, from, to, { ms = 800, digits = 0, prefix = '', suffix = '' } = {}) {
  if (el._busy) from = el._shown;
  const show = v => { el._shown = v; el.textContent = prefix + v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }) + suffix; };
  cancelAnimationFrame(el._count);
  if (reduced) { el._busy = false; return show(to); }
  el._busy = true;
  const start = performance.now();
  (function step(now) {
    const t = clamp((now - start) / ms);
    show(from + (to - from) * ease(t));
    if (t < 1) el._count = requestAnimationFrame(step); else el._busy = false;
  })(start);
}

// One clock for the whole page. tick(dt) moves the state on 4 times a second, draw(dt) runs every frame.
// Replace tick with real data later; draw stays the same.
export function clock({ tick, draw, every = 0.25 }) {
  let last = performance.now(), wait = 0, on = true;
  function frame(now) {
    if (!on) return;
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now; wait += dt; // a hidden tab does not jump ahead
    while (wait >= every) { tick(every); wait -= every; }
    draw(dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return () => { on = false; };
}

// A film that loops without a visible jump. Put two identical <video muted playsinline> on top of the still,
// both with opacity 0. Everything drawn on the map needs z-index 2 or more.
// To change the speed, set playbackRate on both.
export function seamlessLoop(a, b, { fade = 0.6 } = {}) {
  if (reduced) return;
  let front = a, back = b, busy = false;
  for (const v of [a, b]) { v.style.opacity = 0; v.style.transition = `opacity ${fade}s linear`; }
  const begin = () => front.play().then(() => { front.style.opacity = 1; }).catch(() => {});
  front.readyState >= 2 ? begin() : front.addEventListener('canplay', begin, { once: true });
  (function watch() {
    if (!busy && front.duration && front.currentTime >= front.duration - (fade + 0.1) * front.playbackRate) {
      busy = true;
      back.currentTime = 0;
      back.style.zIndex = 0; front.style.zIndex = 1; // the old one fades away on top, so the still never shows through
      back.style.transition = 'none'; back.style.opacity = 1;
      back.play().then(() => {
        front.style.opacity = 0;
        setTimeout(() => {
          front.pause();
          back.style.transition = `opacity ${fade}s linear`;
          [front, back] = [back, front]; busy = false;
        }, fade * 1000 + 60);
      }).catch(() => { busy = false; });
    }
    requestAnimationFrame(watch);
  })();
}

// A map you drag, wheel-zoom, pinch and fly around. `stage` is the window, `map` the picture box inside it
// (position: absolute; left: 0; top: 0). The map always covers the stage and is centred in it;
// for a floor that sits between side panels, take the camera from the Dairy reference instead. Points are fractions of the picture (0 to 1).
// start: where it opens and where home() returns (phones often need another one). open: the middle of the part of the
// stage that no card covers; fly() puts its point there. wheel: false on pages that scroll.
// const cam = camera(stage, map, {ratio: 16/9}); cam.fly(.72, .33, 2.1); cam.home();
export function camera(stage, map, { ratio = 16 / 9, max = 3.2, start = { x: 0.5, y: 0.5, z: 1 }, open = { x: 0.5, y: 0.5 }, wheel = true, onChange = () => {} } = {}) {
  let W = 1, H = 1, w = 1, h = 1;
  const now = { ...start }, goal = { ...start }, fingers = new Map();
  let gap = 0, last = performance.now(), moved = 0;
  function limit() {
    goal.z = clamp(goal.z, 1, max);
    const mx = W / (2 * w * goal.z), my = H / (2 * h * goal.z); // never show past the picture's edge
    goal.x = clamp(goal.x, mx, 1 - mx); goal.y = clamp(goal.y, my, 1 - my);
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight; w = Math.max(W, H * ratio); h = w / ratio;
    map.style.width = w + 'px'; map.style.height = h + 'px'; map.style.transformOrigin = '0 0'; limit(); Object.assign(now, goal);
  }
  function zoomAt(px, py, factor) { // keep the point under the cursor where it is
    const z = clamp(goal.z * factor, 1, max), dx = (px - W / 2) / w, dy = (py - H / 2) / h;
    goal.x += dx / goal.z - dx / z; goal.y += dy / goal.z - dy / z; goal.z = z; limit();
  }
  const at = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  stage.style.touchAction = 'pan-y'; // one finger up or down still scrolls the page on phones
  stage.addEventListener('pointerdown', e => {
    moved = 0;
    if (e.target.closest('button, a, input, [data-ui]')) return;
    fingers.set(e.pointerId, at(e)); stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    const old = fingers.get(e.pointerId); if (!old) return;
    const p = at(e); fingers.set(e.pointerId, p);
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (gap) zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d / gap);
      gap = d; moved = 99; // a pinch is never a click
    } else {
      moved += Math.abs(p[0] - old[0]) + Math.abs(p[1] - old[1]);
      goal.x -= (p[0] - old[0]) / (w * goal.z); goal.y -= (p[1] - old[1]) / (h * goal.z); limit();
    }
  });
  for (const type of ['pointerup', 'pointercancel']) stage.addEventListener(type, e => { fingers.delete(e.pointerId); gap = 0; });
  stage.addEventListener('wheel', e => {
    if (!wheel || e.target.closest('[data-ui]')) return;
    e.preventDefault(); zoomAt(...at(e), Math.exp(-e.deltaY * 0.0016));
  }, { passive: false });
  new ResizeObserver(size).observe(stage); size();
  (function frame(t) {
    const dt = Math.min(0.1, Math.max(0, (t - last) / 1000)); last = t;
    for (const k of ['x', 'y', 'z']) now[k] = reduced ? goal[k] : glide(now[k], goal[k], 6.5, dt);
    map.style.transform = `translate(${W / 2 - now.x * w * now.z}px, ${H / 2 - now.y * h * now.z}px) scale(${now.z})`;
    map.style.setProperty('--unzoom', 1 / now.z); // markers: transform: scale(var(--unzoom)) keeps them the same size
    onChange(now);
    requestAnimationFrame(frame);
  })(last);
  return {
    fly(x, y, z = 2) { Object.assign(goal, { x: x - (open.x - 0.5) * W / (w * z), y: y - (open.y - 0.5) * H / (h * z), z }); limit(); },
    home() { Object.assign(goal, start); limit(); },
    zoom(f) { zoomAt(W / 2, H / 2, f); },
    get dragged() { return moved > 6; }, // true right after a drag: ignore that click
  };
}

// One action, many answers: chain([[0, press], [300, countTonnes], [1250, addPicker]])
export function chain(steps) {
  const timers = steps.map(([ms, run]) => setTimeout(run, reduced ? 0 : ms));
  return () => timers.forEach(clearTimeout);
}

// Run when the fonts and the world's picture are there, or after 3 seconds whatever happens, so nothing stays hidden.
// opening(() => document.body.classList.add('ready'), document.querySelector('.world img'))
export function opening(run, img) {
  let done = false; const go = () => { if (!done) { done = true; run(); } };
  Promise.all([document.fonts.ready, img ? img.decode().catch(() => {}) : 0]).then(go); setTimeout(go, 3000);
}
