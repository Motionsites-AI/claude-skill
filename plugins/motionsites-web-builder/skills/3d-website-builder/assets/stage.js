// A small, safe base for a 3D page. Works with any recent three.js.
//
//   import * as THREE from 'three';
//   import { createStage } from './stage.js';
//   const stage = await createStage(THREE, {
//     canvas: document.querySelector('canvas'),
//     setup({ scene, camera, renderer }) { ... },      // may be async; add lights, objects
//     frame({ dt, time, pointer, reduced }) { ... },   // pose everything; called before each draw
//     resize({ width, height, portrait }) { ... },     // optional; frame the object. Also runs when
//                                                      // sharpness drops, so rebuild textures only if the size changed
//   });
//   if (!stage) the page has no 3D: <html class="no-3d"> is set, show your still picture.
//
// frame() runs once before createStage returns, so use its arguments there, not `stage`.
// A scene measured in pixels (like Hot Sauce) needs its own near, far and toneMapping (THREE.NoToneMapping).
// If the graphics context is lost later, "is-3d" is replaced by "no-3d". Hide and show the
// canvas with these two classes only, never with inline styles, and that case works by itself.
// In a single-file page, paste this file into the module script and drop the word `export`.
//
// <html> gets the class "is-3d" after the first frame is drawn: fade the canvas in on it.
// Call stage.redraw() after a change when motion is reduced (for example on scroll).

export async function createStage(THREE, { canvas, setup, frame, resize, maxRatio = 2, minRatio = 0.75, renderer: options = {}, fov = 28, near = 0.1, far = 200, toneMapping = THREE.ACESFilmicToneMapping }) {
  const root = document.documentElement;
  const fail = (why) => { console.warn('3D is off:', why); root.classList.remove('is-3d'); root.classList.add('no-3d'); return null; };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', ...options });
  } catch (error) { return fail(error.message); }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = toneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, near, far);
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };           // -1..1, eased
  let ratio = Math.min(devicePixelRatio || 1, maxRatio);
  let width = 0, height = 0, visible = true, lost = false, raf = 0, last = 0, time = 0, dirty = true;

  function fit() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    width = w; height = h;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    resize?.({ width, height, portrait: w < h * 0.95, scene, camera, renderer });
    dirty = true;
  }

  // Lower the sharpness when frames stay slow. It never goes back up, so it cannot flicker.
  let slow = 0, seen = 0;
  function watch(ms) {
    if (++seen < 40 || ms > 250) return;                  // ignore start-up and pauses
    slow = ms > 22 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 30 && ratio > minRatio) { ratio = Math.max(minRatio, ratio * 0.8); slow = 0; seen = 0; fit(); draw(0); }   // draw again: resizing clears the canvas
  }

  function draw(dt) {
    const k = 1 - Math.exp(-dt * 6);
    pointer.x += (pointer.tx - pointer.x) * k;
    pointer.y += (pointer.ty - pointer.y) * k;
    frame?.({ dt, time, pointer, reduced: media.matches, scene, camera, renderer, width, height });
    renderer.render(scene, camera);
  }

  function loop(now) {
    raf = 0;
    if (!visible || document.hidden || lost) return;
    const ms = last ? now - last : 16;
    last = now;
    if (media.matches) {                                  // reduced motion: draw only when something changed
      if (dirty) { dirty = false; pointer.tx = pointer.ty = 0; draw(1); }
    } else {
      const dt = Math.min(ms / 1000, 0.05);
      time += dt;
      draw(dt);
      watch(ms);
    }
    raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf) { last = 0; seen = 0; raf = requestAnimationFrame(loop); } };

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; fail('the graphics context was lost'); });
  try { await setup?.({ scene, camera, renderer }); }
  catch (error) { renderer.dispose(); return fail(error?.message ?? error); }
  if (lost) return null;
  fit();
  try { await renderer.compileAsync?.(scene, camera); } catch { /* it compiles on the first draw instead */ }
  if (lost) return null;
  draw(1);
  root.classList.add('is-3d');

  const sizes = new ResizeObserver(() => { fit(); if (width && !lost) draw(0); });
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }, { rootMargin: '100px' });
  views.observe(canvas);
  const move = (e) => { if (e.pointerType === 'touch') return; pointer.tx = (e.clientX / innerWidth) * 2 - 1; pointer.ty = (e.clientY / innerHeight) * 2 - 1; };
  const leave = () => { pointer.tx = pointer.ty = 0; };
  const redraw = () => { dirty = true; };
  addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', wake);
  media.addEventListener('change', redraw);
  wake();

  return {
    scene, camera, renderer, pointer, redraw,
    get lost() { return lost; },
    get ratio() { return ratio; },
    get width() { return width; },
    get height() { return height; },
    stop() {
      cancelAnimationFrame(raf); lost = true;
      sizes.disconnect(); views.disconnect();
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', wake);
      media.removeEventListener('change', redraw);
      renderer.dispose();
    },
  };
}

// Progress 0..1 of a tall section with a sticky stage inside it, smoothed over time.
//   const story = scrollProgress(document.querySelector('.story'));
//   in frame(): const p = story.update(dt, reduced);
export function scrollProgress(section, speed = 7) {
  let value = null;
  return {
    update(dt, reduced = false) {
      const box = section.getBoundingClientRect();
      const target = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      value = value === null || reduced ? target : value + (target - value) * (1 - Math.exp(-dt * speed));
      return value;
    },
  };
}

// keys(p, [[0, 0], [0.4, 2], [0.6, 2], [1, -1]]) → value at p. It stops at every key: good for
// moves with a rest between them. For one flowing move through many keys, use curve() below.
export function keys(p, list) {
  if (p <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) {
    const [b, y] = list[i];
    if (p <= b) {
      const [a, x] = list[i - 1];
      const t = b === a ? 1 : (p - a) / (b - a);
      return x + (y - x) * t * t * (3 - 2 * t);
    }
  }
  return list[list.length - 1][1];
}

// const x = curve([[0, 0], [0.3, 1], [0.6, 4], [1, 5]]); x(p) → one smooth line through all keys:
// no stop at a key and never past a key's value. Two equal keys in a row make a rest.
export function curve(list) {
  const n = list.length, x = list.map((k) => k[0]), y = list.map((k) => k[1]), d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) continue;
    const a = x[i] - x[i - 1], b = x[i + 1] - x[i];
    m[i] = (3 * (a + b)) / ((2 * b + a) / d[i - 1] + (b + 2 * a) / d[i]);
  }
  return (p) => {
    if (p <= x[0]) return y[0];
    if (p >= x[n - 1]) return y[n - 1];
    let i = 0;
    while (p > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (p - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// Where a 3D point is on the canvas, in CSS pixels: for HTML labels and leader lines.
//   const { x, y, front } = screenPoint(stage, part.localToWorld(vector.set(0, 1, 0)));
export function screenPoint({ camera, width, height }, point) {
  const v = point.clone().project(camera);
  return { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height, front: v.z < 1 };
}
