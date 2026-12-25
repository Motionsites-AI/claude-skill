// Scroll-scrubbed film on a canvas. One film = one or more clips that join end to start.
//
//   const film = createFilm(canvas, {
//     clips:  ['assets/clip-1.mp4', 'assets/clip-2.mp4'],
//     stills: ['assets/still-1.webp', 'assets/still-2.webp', 'assets/still-3.webp'],  // clips.length + 1
//     focus:  t => 0.5,          // optional: which part of the picture (0 left .. 1 right) stays in view on narrow screens
//     fit:    'cover',           // or 'contain'
//   });
//   film.draw(t);                // t runs from 0 to clips.length: 0 = still 1, 1 = still 2, 1.5 = halfway through clip 2
//   film.progress                // 0..1, how much is decoded
//
// Call film.draw(t) every animation frame with the eased scroll time. It draws the nearest still until a clip
// is ready, and keeps drawing stills where WebCodecs is missing, so the stage is never blank.
const MP4BOX = 'https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js';

const WORKER = `importScripts('${MP4BOX}');
onmessage = async ({ data: { id, url, maxW } }) => {
  try {
    const res = await fetch(url); if (!res.ok) throw Error(res.status + ' ' + url);
    const buf = await res.arrayBuffer(); buf.fileStart = 0;
    const file = MP4Box.createFile(), jobs = []; let n = 0, dec, failed;
    file.onError = e => failed = e;
    file.onReady = info => {
      const tr = info.videoTracks[0], k = Math.min(1, maxW / tr.video.width);
      const w = Math.round(tr.video.width * k), h = Math.round(tr.video.height * k);
      const cv = new OffscreenCanvas(w, h), cx = cv.getContext('2d');
      postMessage({ id, count: tr.nb_samples });
      dec = new VideoDecoder({
        output: f => { cx.drawImage(f, 0, 0, w, h); f.close(); const i = n++;
          jobs.push(cv.convertToBlob({ type: 'image/jpeg', quality: .9 }).then(blob => postMessage({ id, i, blob }))); },
        error: e => failed = e });
      const box = file.getTrackById(tr.id).mdia.minf.stbl.stsd.entries.map(e => e.avcC || e.hvcC || e.vpcC || e.av1C).find(Boolean);
      const ds = new DataStream(undefined, 0, DataStream.BIG_ENDIAN); box.write(ds);
      dec.configure({ codec: tr.codec, codedWidth: tr.video.width, codedHeight: tr.video.height, description: new Uint8Array(ds.buffer, 8) });
      file.setExtractionOptions(tr.id, null, { nbSamples: 100000 }); file.start();
    };
    file.onSamples = (_, __, s) => s.forEach(x => dec.decode(new EncodedVideoChunk({
      type: x.is_sync ? 'key' : 'delta', timestamp: 1e6 * x.cts / x.timescale, duration: 1e6 * x.duration / x.timescale, data: x.data })));
    file.appendBuffer(buf); file.flush();
    if (failed) throw failed;
    await dec.flush(); await Promise.all(jobs);
    if (failed) throw failed;
    postMessage({ id, done: n });
  } catch (e) { postMessage({ id, error: String(e) }); }
};`;

export function createFilm(canvas, { clips, stills = [], focus = () => .5, focusY = () => .5, fit = 'cover', background = null }) {
  const cx = canvas.getContext('2d'), abs = u => new URL(u, location.href).href;
  const clip = clips.map(() => ({ blobs: [], count: 0, ready: false })), pics = stills.map(src => { const im = new Image(); im.src = src; return im; });
  const bmp = new Map(), loading = new Set(), KEEP = 40; let last = 0, dir = 1;
  const film = { progress: 0, ready: false, error: null, draw, clips: clip };

  if ('VideoDecoder' in window && 'OffscreenCanvas' in window) {
    const w = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })));
    const maxW = Math.min(innerWidth, innerHeight) < 820 ? 1280 : 1920;
    const next = id => id < clips.length ? w.postMessage({ id, url: abs(clips[id]), maxW }) : (film.ready = true, w.terminate());
    w.onmessage = ({ data: d }) => { const c = clip[d.id];
      if (d.count) c.count = d.count;
      if (d.blob) c.blobs[d.i] = d.blob;
      if (d.error) { film.error = d.error; console.warn('film clip', d.id, d.error); next(d.id + 1); }
      if (d.done) { c.count = d.done; c.ready = true; next(d.id + 1); }
      film.progress = clip.reduce((s, c) => s + (c.ready ? 1 : c.count ? c.blobs.length / c.count : 0), 0) / clips.length;
    };
    next(0);
  } else film.error = 'WebCodecs missing: showing stills';

  function get(k, i) {
    const key = k * 1e5 + i, b = bmp.get(key); if (b) return b;
    const blob = clip[k].blobs[i];
    if (blob && !loading.has(key)) { loading.add(key); createImageBitmap(blob).then(b => { bmp.set(key, b); loading.delete(key); trim(); }); }
  }
  const pos = key => { const k = Math.floor(key / 1e5); return k + (key % 1e5) / Math.max(1, clip[k].count - 1); };
  function trim() { if (bmp.size <= KEEP) return;
    [...bmp.keys()].sort((a, b) => Math.abs(pos(b) - last) - Math.abs(pos(a) - last)).slice(0, bmp.size - KEEP).forEach(k => { bmp.get(k).close(); bmp.delete(k); }); }

  function put(im, t, alpha = 1) {
    const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height; if (!iw) return false;
    const W = canvas.width, H = canvas.height, s = fit === 'contain' ? Math.min(W / iw, H / ih) : Math.max(W / iw, H / ih);
    const w = iw * s, h = ih * s, clampTo = (f, box, size) => size <= box ? (box - size) / 2 : Math.min(0, Math.max(box - size, box / 2 - f * size));
    cx.globalAlpha = alpha; cx.drawImage(im, clampTo(focus(t), W, w), clampTo(focusY(t), H, h), w, h); cx.globalAlpha = 1; return true;
  }
  function draw(t) {
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    t = Math.min(clips.length, Math.max(0, t)); if (t !== last) dir = t > last ? 1 : -1; last = t;
    const k = Math.min(clips.length - 1, Math.floor(t)), c = clip[k], x = (t - k) * (c.count - 1), i = Math.floor(x), f = x - i;
    if (c.ready) {
      for (let n = 1; n <= 6; n++) { const j = i + n * dir; if (j >= 0 && j < c.count) get(k, j); }
      let j = i, a = get(k, i);                                    // exact frame, else the nearest decoded one
      for (let n = 1; !a && n < 14; n++) a = bmp.get(k * 1e5 + i - n) || bmp.get(k * 1e5 + i + n);
      if (a) { if (background) { cx.fillStyle = background; cx.fillRect(0, 0, W, H); } else if (fit === 'contain') cx.clearRect(0, 0, W, H);
        put(a, t); const b = f > .01 && i + 1 < c.count && get(k, i + 1); if (b) put(b, t, f); return true; }
    }
    const pic = pics[Math.round(t)]; if (pic && pic.complete && pic.naturalWidth) { if (fit === 'contain') cx.clearRect(0, 0, W, H); put(pic, t); return true; }
    return false;
  }
  return film;
}
