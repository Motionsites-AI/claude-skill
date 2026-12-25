# Oat & Ember: Pour in Spirals (exact rebuild brief)

> The files named `assets/…` are not included. Their descriptions say what each one shows: make your own for your business.

Build one HTML page, `index.html`, for a fictional coffee roastery called **OAT & EMBER**. It has three parts that play in order:

1. A **2.05 s splash on load**: an amber coffee drop on a dark screen, a glossy stream spiralling in around it into a tight ring, then the ring bursting outward with the page inside it.
2. A **scroll-scrubbed film** (section 1), keyed from a green-screen video over the linen page: the stream falls into a glass cup from the top edge in front of the navbar as the page opens, then scrolling pushes in to the crema, raises a droplet crown and a big amber sphere, and lowers to a grazing view of a spinning crema vortex. Straight 3D text tags, set like spokes pointing at the screen centre, fly out of the vortex once the sphere has settled.
3. A **dive and circle reveal** into section 2: a **3D ring carousel of six coffee bags** (Three.js) on a linen stage. A glowing line wraps the centre bag.

All text is HTML/SVG/canvas in code. Nothing is baked into the video. Plain HTML, CSS and one ES module script, with Three.js 0.170 from jsDelivr. There is no build step.

---

## 1. Assets (use these exact links)

| What | File | Notes |
|---|---|---|
| Section 1 film (flat chroma green) | `assets/clip-1.mp4` | 1920×1080, 25 fps, 130 frames, 5.2 s, no audio. Load with `crossOrigin='anonymous'`; keyed in WebGL (section 6). |
| Film start still (flat chroma green) | `assets/still-1.webp` | The film's first frame (cup, no stream). 1920 px wide, `crossOrigin='anonymous'`, keyed like the film. |
| Pour still (splash drop, beans) | `assets/still-2.webp` | 2688×1520. Save two sizes: 1280 px wide for the splash, 2688 for the bean crops. |
| Coffee bag GLB | `assets/model-1.glb` | Compress with `gltf-transform` (meshopt + webp textures at 1024) to about 388 KB. Embed it in the page as `data:model/gltf-binary;base64,…`. |
| Coffee cup GLB | `assets/model-2.glb` | Same compression (about 339 KB), embedded as base64. |
| Three.js | importmap: `three` → `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js`, `three/addons/` → `https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/` | Uses GLTFLoader + MeshoptDecoder, RoomEnvironment, DecalGeometry. |

**Fonts** (latin woff2, embedded as base64 `@font-face`, `font-display:swap`):
- **Fraunces 800**: `https://fonts.gstatic.com/s/fraunces/v40/6NUh8FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0K7iN7hzFUPJH58njr1a03gg7S2nfgRYIcNxyTCf7T.woff2` (logo, headline, bag labels)
- **Manrope** variable, declared `font-weight:400 800`: `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2` (nav, spec line, carousel labels, CTA, outline word)
- **Anton 400**: `https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm3Kz-C8.woff2` (text on the 3D tags)

## 2. Colour tokens

`--linen #F2ECE4` (page and stage when warm) · `--linen-dim #D9CEC1` (stage before warm-up) · `--taupe #C8B8A9` · `--caramel #C9A27E` · `--mocha #8B5E3C` (CTA, active dot) · `--ink #2F2219` (nav, labels) · `--head #3B2719` (headline). The splash uses `#1F150F` behind everything, with a radial `#33231A → #170F0A` backdrop.

Reset: `*{box-sizing:border-box;margin:0;padding:0}`. The `html` background is linen, the text is ink, Manrope with antialiasing. `body{overflow-x:hidden}`.

## 3. Units

- `--u: min(100vw/1440, 100vh/668)` scales section 1 text from a 1440-wide frame.
- The nav has its own unit `--n: min(100vw/1440, 1.25px)`.
- Section 2 uses JS-set `--r` (px per mockup px of a contained 1440×728 frame), `--ox` and `--oy` (frame offsets).
- Small-screen tier: `(max-width:819px), (orientation:portrait) and (max-width:1024px)`.

## 4. Nav (fixed, z-index 20, height 150n, pointer-events only on children)

- **Logo** "OAT &<br>EMBER": centred (`left:50%; translateX(-50%)`), top 22n. Fraunces 800, 33n, line-height .88, letter-spacing −.01em, centred text, ink.
- **Links** Home · Process · Products · Roastery · About: centred, top 97n, gap 33n, Manrope 600 18.5n, nowrap.
  - "Home" is active, with a 2.6n ink bar under it. The bar runs 8n past each side, 7n below the text, radius 2px.
- **Tools** (right 58n, top 40n, gap 34n):
  - a bell icon (24-unit viewBox, stroke 1.6: a bell path `M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10Z` and clapper `M10 19.5a2.2 2.2 0 0 0 4 0`);
  - a search icon (circle r 6.5 at 10.5,10.5 and line `m15.5 15.5 5 5`, stroke 1.8). Both icons are 28n.
  - A **Sign In** pill: 41n tall, 30n side padding, 1.6n ink border, radius 999px, Manrope 600 18.5n.
- **Small tier:**
  - `--n: min(100vw/600, 1px)`.
  - The logo moves left (left 40n, no transform, left-aligned, `max(20px, 32n)`).
  - Links: top 96n, gap 22n, `max(12px, 18n)`.
  - Tools: right 30n, gap 22n, icons `max(20px, 26n)`.
  - Sign In: `max(12px, 18n)` text, `max(30px, 41n)` tall.
- **Nav visibility:**
  - During section 1 its opacity is `1 − smooth(seg(reel, 5.85, 6.15))`, so it hides as the swirl begins.
  - Once the circle reveal starts, it follows the landing's `nav` value.
  - `pointer-events` is on only while the opacity is above .5.
- **The stream passes in front of the nav:** the falling coffee stream is drawn again on `#streamCanvas` (z-index 21) above the nav during the intro and the first scroll (section 6).

## 5. Splash (on load, 2.05 s; plays reel seconds 1.94 → 3.94, measured at 0.08 s steps)

- **What it shows:**
  - 0.00–0.25 s: an amber coffee drop comes into focus at the centre of a flat dark screen, with the pour scene seen through it.
  - 0.42–1.18 s: a thin glossy stream falls in over the top edge and spirals inward around the drop (top → left → bottom → right → top), thickening into a tight ring that hugs it.
  - 0.95–1.40 s: the thin outer start of the stream lets go and breaks into drops.
  - 1.16–2.05 s: the ring bursts outward, thick and glossy. The page shows inside it, the dark screen fades away around it, and the ring leaves past the screen edges, flinging drops. No beans.
- **Canvas:** a full-screen fixed `<canvas id="splash">`, z-index 100, `pointer-events:none`, CSS background `#1C130E`. On its first frame the CSS background becomes transparent and the canvas paints everything.
- **When it's skipped:** with reduced motion, or when `scrollY > 20` on load. In both cases the canvas is removed and the entrance runs at once.
- **Scroll lock:** `html{overflow:hidden}` while it plays. At t ≥ 2.05 s the canvas is removed and scroll is unlocked.
- **Helpers:** t in seconds from the first frame; `seg(t,a,b)` = clamp((t−a)/(b−a), 0, 1); `smooth` = smoothstep; `lerp`.
- **Geometry** (recomputed every frame):
  - Canvas resolution is DPR-aware (max 2).
  - Centre (cx, cy) = the viewport centre; `diag = hypot(W,H)/2`.
  - Drop radius `Rd = min(max(W·.06, min(W,H)·.09), min(W,H)·.11)`.
  - Random values come from a seeded LCG (seed 7, `s = s·16807 mod 2147483647`, value s/2147483647), so every load looks the same.
- **Ring radius and thickness:**
  - Ring centre-line radius R: before 1.16 s it is `1.5·Rd`; after that `max(1.5·Rd, knot(t)·diag)`, linear between these knots (time, share of the half-diagonal):
    `[1.16,.157] [1.24,.383] [1.32,.436] [1.40,.523] [1.48,.575] [1.56,.784] [1.64,.871] [1.80,1.08] [2.05,1.40]`.
  - Ring thickness `ringW`: 0 before 1.16 s, then `lerp(.5·Rd, diag·lerp(.12,.19, seg(t,1.24,1.9)), seg(t,1.16,1.24))`.
  - The spiral is carried outward with the ring by `S = R/(1.5·Rd)`.
- **Dark screen:**
  - Alpha `bgA = 1 − smooth(seg(t, 1.22, 1.55))`.
  - Fill `#1C130E`, plus a radial vignette from transparent (at .3·diag) to `rgba(0,0,0,.35)` (at diag).
  - From 1.16 s a circle of radius `R − ringW·.3` is cut out of it with `destination-out` and `fillStyle '#000'`, so the page shows inside the ring.
  - Then the whole layer is faded by `destination-out` with `rgba(0,0,0, 1−bgA)`.
- **The drop** (alpha `smooth(seg(t,0,.25)) · (1 − smooth(seg(t,1.16,1.26)))`):
  - Blur filter `(1 − t/.25)·10px` while t < .25, then none.
  - Clipped to a circle of radius Rd: a `#D98A3E` fill, then the pour still at alpha .7, drawn at height `2.5·Rd` with its top-left at (cx − .25·width, cy − .5·height).
  - Shading on top: a radial gradient from (cx − .3Rd, cy − .35Rd) r .1Rd to (cx, cy) r Rd, stops `rgba(255,205,140,.25)` → `.75 rgba(214,138,62,.35)` → `rgba(150,80,30,.75)`.
  - A thin rim highlight: stroke `rgba(255,226,180,.7)`, width `max(1, .04Rd)`, an arc from .95π to 1.6π at alpha .8. No glow.
- **The stream** (a spiral band):
  - Angle `phi = PHI0 − u`, with `PHI0 = −π/2 − .7`, so it winds top → left → bottom → right.
  - Radius `spR(u) = Rd·(1.45 + 3.4·e^(−u/1.5))·S`: it starts beyond the top edge and falls to a 1.45Rd ring around the drop. It continues outward for u < 0.
  - Width `spW(u) = Rd·(.16 + .4·smooth((u − .8π − .4)/(1.6π)))`: thin outside, thick on the inner turn. It is multiplied by `thick = 1 + .55·seg(t,1.0,1.2)` and `S^.55`.
  - Head: `U0 = −1.2` until .42 s; then U0 → 0 over .42–.52 s; then `UEND·seg(t,.52,1.18)^1.1`, with `UEND = 3.05π + .4`.
  - Tail: `tailU = lerp(U0, 1.1π + .4, smooth(seg(t,.95,1.35)))`, so the thin start lets go.
  - Tapers: once the tail moves, `smooth((u − tailU)/.5)`; head `.75 + .25·smooth((head − u)/.25)`; never below .35.
  - Sample step about .03 rad (at least 10 samples). Normals are recomputed from the path itself.
  - Alpha `1 − smooth(seg(t, 1.24, 1.5))`.
  - A rounded blob caps the head, at size .55 × its width.
- **Glossy liquid look** (stream and ring): four filled offset bands along the path, each band offset `±w/2·scale + shift·w` along the normal:
  1. scale 1, shift 0, `#8A4F22`, shadowBlur `.35 × max width` in `rgba(0,0,0,.35)`;
  2. scale .86, shift −.03, `#C98340`;
  3. scale .5, shift −.1, `#E3A764`;
  4. scale .14, shift −.24, `rgba(255,236,206,.92)`.
  - The closed ring is filled with `evenodd`.
- **Drops** (`blob`: a `#C98340` ellipse 1.35s × s along its angle, plus a `rgba(255,236,206,.85)` highlight dot of .28s at (−.3s, −.32s)):
  - **12 tail drops**, each with u = rnd·1.4, v = .3 + rnd·.7, s = .05 + rnd·.08, j = rnd − .5.
    - While `k = seg(t,.95,1.5)` runs, each sits at angle `PHI0 − u + .3j`, radius `spR(u) + Rd·v·2.5·k`, falls by `1.6·Rd·k²`, and has size `Rd·s·(1 − .6k)`.
  - **34 ring drops**, each with a = rnd·2π, v = .25 + rnd·.6, s = .06 + rnd·.12, d = rnd·.25.
    - `k = clamp((t − 1.2 − .5d)/.7)`. Each flies from radius `R + ringW/2` out by `diag·v·k·.6`, at size `Rd·s·(1 − .5k)·S^.3`.
- **The ring** (from 1.12 s; alpha ramps 0 → 1 over 1.12–1.16):
  - A closed band of 140 samples at radius `R·(1 + .05·sin(3φ + 5t) + .025·sin(5φ − 3.2t))`.
  - Width `max(.5Rd, ringW)·(1 + .22·sin(2φ + 1.3 + 2t))`.
- **Hand-off:** the page entrance runs once t > 1.16 s, as the ring bursts and the page shows inside it.

## 6. Section 1: scroll film (`.film`, height 500vh)

- **The film is shot on flat chroma green** (`#0BF71A`-ish) and keyed in the browser. Nothing behind the cup or the vortex is in the video: the linen stage colour is drawn by the WebGL clear.
- **Film beats** (film seconds):

  | Film s | What happens |
  |---|---|
  | 0 – 0.12 | the cup on the travertine slab, no stream |
  | 0.12 – 0.6 | a drop and the stream fall in from the top edge into the cup |
  | 0.6 – 1.1 | steady pour, the crema starburst swirls |
  | 1.1 – 2.0 | push-in, same raised side angle |
  | 2.1 – 2.4 | the crema fills the frame; the stream thins and stops |
  | 2.5 – 2.8 | a droplet crown rises from the centre |
  | 2.9 – 3.25 | a big amber sphere rises and settles upper left as the camera lowers |
  | 3.25 – 5.16 | low grazing view over the spinning crema vortex: bubbles, small droplets, a bean passing near the lens |

- **Stage:** `.film-stage` is sticky (top 0, 100vh, overflow hidden, linen). It stacks:
  1. the film canvas (WebGL);
  2. the outline word;
  3. the headline;
  4. the 3D tags canvas.
- **Stream layer above the nav:** a separate 2D canvas `#streamCanvas` right after the `<header>`, `position:fixed; left:0; top:0; z-index:21; pointer-events:none`, full width, CSS height = `nav.offsetHeight + 6` px (backing store × DPR).
- **Chroma key (WebGL, `alpha:true, premultipliedAlpha:true, preserveDrawingBuffer:true, antialias:false`):**
  - One textured quad (triangle strip). The frame is uploaded with `texImage2D` each draw. LINEAR filtering, CLAMP_TO_EDGE.
  - Fragment shader:
    ```glsl
    vec3 c = texture2D(tex, v).rgb;
    float m = max(c.r, c.b);
    float a = 1. - smoothstep(.06, .32, c.g - m);
    c.g = min(c.g, min(m * .96, (c.r + c.b) * .5 + .05));   // spill: blurred crema edges stay brown, not olive
    gl_FragColor = vec4(c * a, a);
    ```
  - Blending `gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)`.
  - **Every draw is two passes:**
    1. clear to transparent, draw the quad, then copy the top band of the canvas (the stream canvas's height) onto `#streamCanvas` at `globalAlpha = streamA`;
    2. clear to linen `(.949, .925, .894, 1)` and draw the quad again. This is what the page shows, so the dive's CSS transform and filter still work on the canvas.
  - `streamA = q > 0 ? 0 : 1 − smooth(seg(ft, 1.60, 1.85))`, so only the falling stream crosses the nav, and it fades before the crema reaches the top of the frame.
- **Start still:** `assets/still-1.webp` at 1920 px wide, `crossOrigin='anonymous'`. It is the film's first frame (cup, no stream, flat green). It is drawn through the same key until the first film frame is cached, and alone for reduced motion.
- **Frame cache:**
  - A hidden 2×2 px muted inline video (`crossOrigin='anonymous'`) plays the film through once.
  - `requestVideoFrameCallback` grabs every presented frame into a canvas (max width 1600) and keeps it as a JPEG blob (quality .9), indexed by `floor(mediaTime·25)`.
  - Any frame it missed is filled by seeking, with a 1.5 s timeout per seek. If a frame is still missing, its neighbour is used.
  - Drawing uses `createImageBitmap` with a 14-entry LRU cache. Wanted frame = `round(ft·25)`; if it isn't cached yet, the nearest cached frame is drawn.
  - The canvas is DPR-sized (max 2) and the frame is drawn cover.
  - Portrait screens (`width < height·.9`):
    - The horizontal focus slides from .345 (the cup) to .5 (the vortex) over film seconds 1.1 → 2.1 (smoothstep).
    - The vertical focus is .62.
    - Both are clamped so no edge shows.
  - `vortexShift` = (film centre − stage centre) / width; the tags follow it.
- **Intro on load (the stream falls in):** when the entrance starts (`html.in` is added, at splash t > 1.16), the film waits until frame `round(.84·25)` is cached (at most 4 s), then plays film 0 → 0.84 s in real time with rAF. Before that the still cup shows. Reduced motion jumps straight to 0.84.
- **Scroll mapping:**
  - Scroll inside the film = `sc = −film.top`.
  - `p = clamp(sc/(3·vh))` maps reel time `t = 3.94 + 3.0·p` over the first 300vh.
  - Reel time maps to film seconds through these knots (linear between them); at t = 3.94 the film shows the intro's current time:
    `[3.94,.84] [4.50,1.10] [5.30,2.10] [5.60,2.55] [5.80,2.95] [6.05,3.25] [6.94,5.16]`.
    These cover the steady pour, the push-in, the crema close-up, the crown, the sphere rising, the settled low view and the end of the vortex.
- **Headline** (Fraunces 800, colour `--head`):
  - Block left `50% + 245u`, top `50% − 176u`.
  - `<h1>` reads "POUR IN" / "SPIRALS." as two block spans, 95u, line-height .885, letter-spacing −.002em.
  - Below it, the spec "93°C · 9 BAR · 28 SEC": Manrope 500 30.5u, letter-spacing .04em, word-spacing .28em, 31u margin-top, 2u margin-left.
  - Opacity `1 − smooth(seg(t, 4.55, 4.90))`.
  - Small tier: left 6%, top `max(112px, 13vh)`, h1 118u, spec `max(12px, 34u)`, with the stage `--u = 100vw/820`.
- **Outline word "CREMA":**
  - Absolute at left 3.1%, top 36.7%. Manrope 500 236u, line-height .75, transparent fill, `-webkit-text-stroke 1.3u rgba(139,94,60,.72)`, transform-origin 30% 50%.
  - Opacity `smooth(seg(t,4.57,4.90)) · (1 − smooth(seg(t,5.80,6.00)))`.
  - Scale `1 + .07·seg(t, 4.57, 5.38)`.
  - Small tier: left 4%, top 24%, 250u.
- **3D tags** (a separate transparent WebGL canvas `#ribCanvas`, alpha, antialias, DPR max 2, sRGB output):
  - **What they are:** flat, straight dark bars set like spokes around the vortex. Each one points at the centre of the screen: thin and far away at its inner end, wide and close at its outer end. The text runs along the bar and always reads left-to-right and upright. No bending, banking or curving.
  - **When:** they start only after the big sphere has risen and settled upper left (6.30). They come out of the vortex small, spread outward, and fly past the lens as the camera dips.
  - **Camera:** PerspectiveCamera fov 34, near 1, far 20000, at the origin looking down −z. On portrait (`w < .9h`) the fov is 50 and x is squashed by `RIB_SQ = .62`.
  - **The bars** (a = screen angle in degrees, 0 = right, + = up; rf / rn = distance from the centre line at the inner / outer end; dn = how much nearer the camera the outer end is; w = bar width):
    | Text | a | rf | rn | dn | w |
    |---|---|---|---|---|---|
    | TIGER-STRIPE CREMA | 17.7 | 113 | 226 | −400 | 42 |
    | SINGLE ORIGIN | 4.0 | 239 | 370 | −350 | 36 |
    | NATURAL PROCESS | −170.4 | 198 | 351 | −380 | 40 |
    | FRESH 48H | −27.0 | 171 | 346 | −360 | 40 |
    | (plain) | 154 | 199 | 370 | −250 | 9 |
    | (plain) | −10 | 60 | 120 | −250 | 8 |
    | (plain) | 75 | 70 | 150 | −250 | 7 |
  - **Mesh:** each bar is one quad: a 4-vertex BufferGeometry with uv `[0,1, 0,0, 1,1, 1,0]` and index `[0,1,2, 1,3,2]`, updated every frame. MeshBasicMaterial, transparent, DoubleSide, depthWrite false, toneMapped false, frustumCulled false. Built once Anton has loaded (`document.fonts.load('400 40px Anton')`).
  - **Texture** (one canvas per bar, sized to the bar's proportions so the type keeps its shape): width 2048, height `max(24, round(2048·w/len))`, where `len = hypot(rn − rf, dn)`.
    - Horizontal gradient `rgba(62,43,31,0)` → (3%) `rgba(62,43,31,.96)` → (97%) `rgba(58,40,29,.96)` → `rgba(58,40,29,0)`.
    - A top sheen `rgba(255,240,220,.10)`, `max(2, .04H)` tall.
    - Text: Anton 400 at `round(.72H)`px, `#EEDFCB`, letter-spacing `round(.03H)`px, centred at (W/2, .54H), squeezed horizontally to fit 90% of the width.
    - CanvasTexture, sRGB, anisotropy 8.
  - **Per frame** (t = reel time; during the dive t = tr):
    - Visible only when 6.30 < t < 7.30. Canvas opacity `smooth(seg(t,6.30,6.42)) · (1 − smooth(seg(t,6.94,7.25)))`.
    - Depth of the inner ends: `Z = lerp(2600,1150, eout(seg(t,6.32,6.62)))` until 6.62, then `lerp(1150,700, seg(t,6.62,6.94))` until 6.94, then `lerp(700,380, seg(t,6.94,7.30))`.
    - Spin `(t − 6.6)·.35` rad is added to every angle, so the spokes drift round with the crema.
    - For each bar, with angle α = a·π/180 + spin:
      - inner end `A = (cos α·RIB_SQ·rf, sin α·rf, −Z)`;
      - outer end `B = (cos α·RIB_SQ·rn, sin α·rn, −(Z + dn))`;
      - `D = normalize(B − A)`; `N = normalize(−(A + B)/2)` (facing the camera); width vector `Wv = normalize(D × N)·w/2`.
      - Vertices: A + Wv, A − Wv, B + Wv, B − Wv.
    - **Reading direction:** project A, B, A + Wv and A − Wv. If B is left of A on screen, flip the texture in u (`repeat.x = −1, offset.x = 1`). If A + Wv is below A − Wv, flip it in v. So the text always reads left-to-right and upright.
    - `setViewOffset(w, h, −vortexShift·w, 0, w, h)`, so the spokes stay centred on the vortex when the film is cropped on portrait.

## 7. Dive and circle reveal (an extra 100vh, after the film)

- **Overlap:** section 2 sits in `.ringwrap` (height 200vh, `margin-top:−200vh`, z-index 2), so it overlaps the last 200vh of the film. Its `.ring` is `position:sticky; top:0`.
- **Progress:** `q = clamp((sc − 3vh)/vh)`. The circle reel time is `tr = q < .3 ? 6.94 + 1.36·q/.3 : 8.30 + .70·(q − .3)/.7`, so the dive takes the first 30%.
- **Dive (tr 6.94 → 8.30):** with `dv = smooth(seg(tr,6.94,8.30))`, the film canvas gets `scale(1 + .22dv)` and `brightness(1 − .38dv) saturate(1 + .25dv)`. The tags keep flying past the lens on tr.
- **Circle:** `clip-path: circle(r at cx cy)` on `.ring`.
  - Radius knots, as a share of the viewport width, measured on the reel:
    `[8.30,0] [8.38,.09] [8.50,.12] [8.62,.20] [8.74,.32] [8.86,.45] [9.00,full]`, where full = `hypot(w,h)/2 + 40`.
  - The radius is clamped to at least 0, so the circle stays closed before 8.30.
  - Centre = the screen projection of the centre bag's middle, world (0, base + 235, 0).
  - At q ≥ .995 the clip-path becomes `none`. With reduced motion it is `none` past q .5.
- **Bag rise:** the carousel group's y = `−560·(1 − eout(seg(tr, 8.30, 8.66)))`.
- **Landing trigger:**
  - When q ≥ .995, the landing runs forward (dir +1).
  - When q drops below that, it rewinds at ×4.12 (dir −4.12).

## 8. Section 2: 3D ring carousel (`.ring`, 100vh, min-height 560px)

- **Renderer:** Three.js WebGL, alpha, antialias, DPR max 2, ACES filmic tone mapping, sRGB output.
- **Lighting:** environment = PMREM of `RoomEnvironment` (sigma .04), intensity .9. A key DirectionalLight `#fff3e4` at 1.6 from (−300, 600, 700).
- **Camera:** fov 24. World units = mockup px of the contained 1440×728 frame, origin at the frame centre.
  - Desktop: `RU = min(w/1440, h/728)`, `OX = (w − 1440RU)/2`, `OY = (h − 728RU)/2`.
  - Small: `RU = min(w/620, h/960)`, `OY = max(h/2 − 440RU, navLinksBottom + 14 − 52RU)`.
  - Distance `d = (h/RU/2)/tan(12°)`.
  - Position `(fcx, fcy + 40, d)`, looking at (fcx, fcy, 0), where `fcx = (w/2 − OX)/RU − 720` and `fcy = 364 − (h/2 − OY)/RU`.
- **Ring:** `rx 720` (520 small), `rz 1190`, base y −266.
  - Six items at `θ = k·60° + offset`.
  - Position `(rx·sinθ, base, rz·(cosθ − 1))`.
  - Rest yaw `−θ·.22`.
  - Visibility `smooth((cosθ + .35)/.55)` on every material's opacity.
- **Bag:** the GLB scaled to 470 tall and stood on its base.
  - Material colour = the product's bag colour ×1.12, roughness .78.
  - **Label decal** (DecalGeometry): centred at 34.5% of the height on the front face, size (.78w, .52h, 1.4d), `polygonOffsetFactor −4`. Its 512×600 canvas texture has:
    - "OAT &" / "EMBER" in Fraunces 800 132px, centred at y 150 and 262, in the product's ink colour;
    - a rounded label box at (60, 372, 392×158, r 10) in the label colour;
    - inside it, the two notes lines in Manrope 600 34px, at x +26 and y +64 / +110;
    - a stroked circle r 32 with an inner arc r 15 (.4 → 1.7π rad) at the right of the box.
- **Cups:** the GLB scaled to 118 tall.
  - A **pair** shows when the bag sits left: (60, z 330, s 1.0, ry .3) and (225, z 270, s 1.04, ry −.15).
  - A **single** cup shows when it sits right: (30, z 250, s 1.06, ry −.5).
  - Their opacity follows the side factor: `1 − smooth((|θ| − .35)/.5)` sets the centre amount, and side = 1 − centre.
- **Products** (name · notes · bag · label · ink · labelInk):
  1. Cerrado · "Cerrado · Cocoa / Hazelnut" · #4A3427 · #C9A27E · #F2E6D6 · #2F2219
  2. Sidamo · "Sidamo · Peach / Jasmine" · #6B4A35 · #A8613A · #F2E4D2 · #F6EADB
  3. Antioquia · "Antioquia · Toffee" · #EDE3D3 · #5C5B42 · #2F2219 · #EFE7DA (active at start, index 2)
  4. Huila · "Huila · Caramel" · #D9C6B2 · #9A5A35 · #2F2219 · #F3E6D6
  5. Tarrazú · "Tarrazú · Honey / Citrus" · #B9946F · #4F3424 · #2F2219 · #F2E4D2
  6. Yirgacheffe · "Yirgacheffe · Bergamot" · #E3D3BF · #7A4B30 · #2F2219 · #F3E6D6
- **Glowing orbit line:** one open centripetal Catmull-Rom path through these points:
  1. Lead-in (−1000,72,−600), (−720,64,−320), (−440,42,−100), (−235,56,10).
  2. The loop: points on an ellipse 285 × 200 (x, z), transformed by position (−30,−112,0) and rotation (.98, 0, −.20), for a from −.62π down to −2.56π in steps of .1. It runs back-top → left → front-bottom → right → back-top, so the line is in front of the bag on the left and bottom and behind it on the right.
  3. Lead-out (250,34,−30), (430,−22,−130), (660,−120,−390), (960,−200,−640).
  - Three TubeGeometry layers (900 segments, radial 10, renderOrder 3):
    - radius 2.4 `#FFF7EC` op 1;
    - radius 6 `#F4BE86` op .45;
    - radius 13 `#E9A867` op .16.
  - Shader (uv.x = arc length, shared uniforms `lo`, `hi`, `time`):
    - `vis = smoothstep(lo, lo+.02, u)·(1 − smoothstep(hi−.004, hi, u))`
    - end fades `smoothstep(0,.07,u)·(1 − smoothstep(.9,1,u))`
    - travelling pulse `flow = .62 + .38·pow(.5 + .5·sin((3u − .32·time)·2π), 5)`
    - a bright head at `hi` while drawing: `exp(−((hi − u)·70)²)`, adding +.4 to the colour and ×1.6 to the alpha
    - alpha `op·(vis·ends·flow + 1.6·head)`
    - transparent, no depth write
  - Layer opacity = base × `lerp(.7, 1, warm)`. `time` = seconds while section 2 is on screen.
- **Curved labels** (SVG `textPath`, Manrope 700, ink, font size `max(12px, 23·RU)` on desktop and 25·RU on small; the arc strokes are invisible):
  - Left arc (desktop) `M(394,352) Q(484,288) (612,278)` shows the previous product's notes.
  - Right arc `M(892,306) Q(1012,310) (1106,398)` shows the next product's notes.
  - Small-tier arcs: left `M(440,150) Q(530,92) (700,84)`, right `M(745,84) Q(905,92) (1010,150)`.
  - Notes split after " / " into two lines:
    - left line 1 dy −12, line 2 at offset 46·RU, dy 14;
    - right line 1 dy −10, line 2 at offset 40·RU, dy 16.
  - Coordinates are frame px × RU plus OX/OY.
- **Pager:** six dots in a column at left `38r − 6px`, vertical centre `oy + 342r`, gap 4r.
  - Each button is 24r, at least 24px. The dot is a 10r ring with a 1.5px ink border.
  - The active dot is 22r with a mocha border and a double inset ring (4r linen, 11r mocha).
  - Small tier: a row centred at `oy + 690r`.
- **CTA "Taste the Spiral":**
  - Left `1113r + ox`, top `637r + oy`, 277r × 61r, pill, 1.6r mocha border, Manrope 600 25r, mocha text.
  - A `::before` mocha fill at opacity `--fill`; the text colour mixes to linen with the fill.
  - Hover: a `0 0 0 5r rgba(201,162,126,.28)` ring.
  - Small tier: centred at `oy + 745r`, `max(200px, 300r)` × `max(48px, 70r)`.
- **Beans:** three `div`s cropped from the pour still (loaded at w 2688, using background-size and background-position), `mix-blend-mode:multiply`, a radial mask.
  - b1 at (310,122) w 76, crop (71,120,186,168)
  - b2 at (962,170) w 64, crop (2333,898,246,184)
  - b3 at (900,612) w 138, same crop as b1, blur 5r; hidden on small screens
  - Opacity `lerp(.55, 1, warm)`.

## 9. Landing (reel 9.00 → 10.83, 1.53 s in real time once the circle covers the screen)

- **State values,** for landing time L:
  - spin = `eio(seg(L,0,.60))`: the bags travel one step (from −60°) along the ring and settle. Each near-centre bag also yaws `sin(π·spin)·90°` edge-on toward its side.
  - labels = `smooth(seg(L,.40,.70))`: the curved labels and pager fade in.
  - nav = `smooth(seg(L,.60,.80))`.
  - ctaLine = `smooth(seg(L,.70,.83))`: the CTA outline fades in.
  - warm = `eio(seg(L,1.17,1.53))`: the stage goes `#D9CEC1 → #F2ECE4`, tone-mapping exposure .62 → 1.0, and the CTA fill goes 0 → 1.
- **Line draw-on:**
  - During the circle: `hi = .3·smooth(seg(tr, 8.70, 9.0))`.
  - During the landing: `hi = lerp(.3, 1, eio(seg(L, 0, .55)))`.
- **Rewind:** scrolling back up runs L backwards at ×4.12.

## 10. Switching (0.6 s, as the original)

- **Duration:** `600ms · |steps|^.5`, cubic ease-in-out on the ring offset. The bag nearest the centre does a half-turn yaw.
- **Mid-switch:** at k .45 the active index and pager update.
  - Labels fade out over k 0 → .3 and back in over k .55 → .85.
  - **Line:** for k < .45, `lo = eio(k/.45)` with hi 1, so the tail runs out, letting go of the leaving bag. After that, `lo = 0` and `hi = eio((k − .45)/.55)`, so it draws itself around the arriving bag with the bright head.
- **Triggers:**
  - drag on the canvas: one step per gesture past 60px; left drag = next;
  - a click on the left or right third of the canvas = previous or next;
  - the pager dots;
  - ← / → keys, only once q ≥ .995.
- **Queueing:** one request made during a move is queued and played next.
- The mouse wheel always scrolls the page; it never switches bags.

## 11. Entrance (once, after the splash hands off)

Web Animations API, 1000ms, `cubic-bezier(.16,1,.3,1)`, `fill:backwards`.
- Each nav child fades in from translateY(−10px), staggered 80ms.
- The headline's two lines and the spec rise from translateY(18px), at delays 220, 340 and 460ms.
- At the same moment the film intro starts (section 6): the stream falls in over the nav.

## 12. Loop and resize

- One `requestAnimationFrame` loop runs only while something moves: the landing, a switch, or the line pulse while section 2 is visible.
- Scroll calls `updateFilm()` and requests a frame.
- Resize re-sizes the film canvas, the stream layer, the tags renderer and the ring.

## 13. Reduced motion

`prefers-reduced-motion: reduce`:
- no splash, entrance, intro or film caching; the keyed start still stays (with no stream);
- no transitions;
- the landing jumps to its end;
- switches are instant;
- the line is fully drawn;
- the circle clip is removed past halfway.

## 14. Responsive checks

Desktop 1440×900, tablet 768×1024, phone 390×844:
- no sideways scroll;
- the nav fits;
- text is at least 11px;
- touch targets are at least 24px.