# Alpine Tower Ride: exact recreation prompt

Build a single self-contained `index.html` landing hero for a fictional alpine residence tower, **"Halden Peaks"**. The whole page is one scroll-driven elevator ride.

- It opens on a glass-and-timber tower at dusk among snowy pines.
- Scrolling flies the camera into the entrance canopy, through the double-height lobby, and up the facade while a floor counter climbs to 32.
- It continues past a sunset penthouse at level 48 to a rooftop infinity pool.
- It ends on the tower at night with a closing headline and a light line running up the tower's edge.

Everything sits on one fixed stage over a tall scroll area. The scroll position is mapped to a 10-second timeline that drives every layer.

Head:
- `<html lang="en">`, `<meta charset="utf-8">`, viewport meta `width=device-width, initial-scale=1`.
- `<title>Halden Peaks Residences</title>`.
- `<link rel="icon" href="data:,">`.
- There are no external libraries except **mp4box 0.5.2**, loaded inside a worker with `importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js')`.

---

## 1. Fonts

| Family | Use | Source | Weights |
|---|---|---|---|
| **Playfair Display** | brand, eyebrows, headlines, rail stat | Google Fonts `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&display=swap` | variable 400–900, only 400 is used |
| **Montserrat** | all UI text | Google Fonts `https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap` | variable 100–900; 300, 400, 500, 600 are used |

- Use the latin variable woff2 files as `@font-face` rules with `font-display: swap`. In the standalone file both are embedded as base64 data URIs.
- `--serif: "Playfair Display", Georgia, serif`.
- `--sans: "Montserrat", system-ui, sans-serif`.
- Body uses `--sans` with `-webkit-font-smoothing: antialiased`.

## 2. Colours, units and reset

| Token | Value | Use |
|---|---|---|
| `--navy` | `#294477` | brand navy (reserved) |
| `--peri` | `#475787` | periwinkle (reserved) |
| `--lav` | `#b9acd8` | lavender: Book button, round button, nav underline, rail dot halo, timeline dot, solid finale CTA |
| `--snow` | `#e8e7ee` | snow white (reserved) |
| ink on lavender | `#1f2f5c` | text on the Book button and solid CTA, round-button bars |
| page | `#1d2f57` | html/body background |
| stage | `#24396b` | stage background behind the pictures |
| `--u` | `min(calc(100vw / 1440), calc(100vh / 900))` | design unit; "N u" below means `calc(N * var(--u))` |
| `--m` | `min(calc(100vw / 390), calc(100vh / 760))` | small-screen unit, defined only in the small-screen media query; "N m" means `calc(N * var(--m))` |

Reset rules:
- `*{box-sizing:border-box;margin:0;padding:0}`.
- `a{color:inherit;text-decoration:none}`.
- `button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}`.
- `html, body`: background `#1d2f57`, colour `#fff`.

## 3. Assets

All twelve files are in this repository's `assets/` folder and on its GitHub Pages copy, which serves `Access-Control-Allow-Origin: *`.

- **Images** are WebP files, 2400 px wide, loaded as they are in each `<img>`.
- **Clips** are fetched raw inside the worker (`fetch(url, {mode:'cors'})`), so pass the worker an absolute URL. Use them as they are, never re-encoded.

**Scene stills** (made at 2688×1520, ratio 1.7684, `IMG_AR = 2688/1520`; the files here are 2400×1357 WebP, the same ratio):

| k | Scene | File |
|---|---|---|
| 0 | Hero: a slim glass tower with timber balcony slabs, warm-lit windows, centred, against a lavender-to-blue dusk sky over snowy pines, snowy peaks at right | https://motionsites-ai.github.io/alpine-tower-ride/assets/tower.webp |
| 1 | Entrance: a wide timber canopy with downlights over a glass lobby front, flanked by snowy pines, at dusk | https://motionsites-ai.github.io/alpine-tower-ride/assets/entrance.webp |
| 2 | Lobby: double-height cream lobby with a sculpted wavy ceiling, cascading glass pendant chandelier, timber feature wall, a long linear fireplace at left, cream sofas, a reception desk with a dried-branch sculpture, floor-to-ceiling windows on snowy pines at right | https://motionsites-ai.github.io/alpine-tower-ride/assets/lobby.webp |
| 3 | Facade at level 32: one glass-fronted residence framed in timber slabs, a lit living room with a ring pendant, cream sofa, stone fireplace and a small potted pine on the balcony, dusk mountains on both sides | https://motionsites-ai.github.io/alpine-tower-ride/assets/residence.webp |
| 4 | Penthouse at level 48: the same framing at sunset, sheer curtains drawn aside, an orange sun on the left horizon over a sea of snowy ridges | https://motionsites-ai.github.io/alpine-tower-ride/assets/penthouse.webp |
| 5 | Rooftop: a timber pavilion with a glass front, two cream parasols, potted pines and loungers behind a glowing turquoise infinity pool, a panorama of snowy peaks under a pink-blue dusk sky | https://motionsites-ai.github.io/alpine-tower-ride/assets/rooftop.webp |
| 6 | Night finale: the tower at right of frame, lit warm, standing above a dark pine valley with a twinkling town and snowy ranges under a deep blue night sky | https://motionsites-ai.github.io/alpine-tower-ride/assets/night.webp |

**Flight clips** (1920×1080, 25 fps, 106 frames ≈ 4.24 s each, one keyframe; each starts on still k and ends on still k+1):

| c | Flight | File |
|---|---|---|
| 0 | Hero tower → entrance: the camera dives down past pines and pushes into the canopy | https://motionsites-ai.github.io/alpine-tower-ride/assets/flight-1.mp4 |
| 1 | Entrance → lobby: glides through the glass doors into the lobby | https://motionsites-ai.github.io/alpine-tower-ride/assets/flight-2.mp4 |
| 2 | Lobby → facade L32: tilts up and rises fast through the ceiling (motion-blurred) out to the facade residence | https://motionsites-ai.github.io/alpine-tower-ride/assets/flight-3.mp4 |
| 3 | L32 → penthouse L48: climbs the facade floor by floor while the light turns to sunset | https://motionsites-ai.github.io/alpine-tower-ride/assets/flight-4.mp4 |
| 4 | Penthouse → rooftop: rises past the roof edge to reveal the pool deck and the peaks | https://motionsites-ai.github.io/alpine-tower-ride/assets/flight-5.mp4 |

## 4. DOM, in order

1. `#stage`
   - `position:fixed; inset:0; overflow:hidden; background:#24396b`.
   - It holds seven `.layer[data-k=0..6]` divs, each wrapping one `<img alt="">` of the matching still.
   - Then come `<canvas id="flight">`, `<div id="trace">` and `<div id="shade">`.
2. `#ui`
   - `position:fixed; inset:0; pointer-events:none; z-index:5`; its links and buttons get `pointer-events:auto`.
   - It holds the util row, `nav.main`, the hero copy, the dots, the Explore button, the rail, the counter, the info caption, the dashes, the residence caption, the timeline, the tags, the finale and the round button.
3. `#scroller`, `height:1040vh`: the only thing that makes the page scroll.

### Stage layers

- `.layer`: `position:absolute; left:0; top:0; width:100%; height:100%; opacity:0; will-change:transform,opacity; transform-origin:50% 50%`.
- `.layer img`: `position:absolute; left:50%; top:50%; width:var(--iw); height:var(--ih); transform:translate(-50%,-50%); display:block; max-width:none`.
- **True cover size:** on load and on resize, set `--iw` and `--ih` on `#stage` to `ceil` of the cover size:
  - if `W/H > IMG_AR`: `iw = W`, `ih = W / IMG_AR`;
  - otherwise `ih = H`, `iw = H * IMG_AR`.
- `#flight`: `position:absolute; inset:0; width:100%; height:100%; opacity:0; pointer-events:none`.
- `#shade`: `position:absolute; inset:0; pointer-events:none; background:linear-gradient(180deg, rgba(20,32,66,.45) 0%, rgba(20,32,66,0) 26%, rgba(20,32,66,0) 74%, rgba(20,32,66,.5) 100%)`.
- `#trace`:
  - Box: `position:absolute; width:3u; margin-left:-1.5u; border-radius:9px; transform-origin:50% 100%; opacity:0; pointer-events:none`.
  - Fill: `background:linear-gradient(0deg, rgba(255,226,180,.25), #fff6e6 70%, #fff)`.
  - Glow: `box-shadow: 0 0 10u rgba(255,214,150,.9), 0 0 26u rgba(255,196,120,.55)`.

### Util row (`.util`, class `ld`)

- Position: `position:absolute; top:10u; left:64u; right:56u; display:flex; justify-content:space-between; align-items:center`.
- Type: `font-size:11u; letter-spacing:.28em; font-weight:500; uppercase`.
- Left: "Luxury Alpine Living".
- Right (`.ic`, gap 26u, letter-spacing .06em): three 17u line icons (stroke `#fff`, width 1.6, no fill, viewBox 0 0 20 20):
  - search: circle cx8.5 cy8.5 r6 plus path `M13 13l5 5`;
  - account: circle cx10 cy6.5 r3.5 plus path `M3 18c1-4 4-6 7-6s6 2 7 6`;
  - language (`.lang`, gap 6u, weight 600): globe circle r8 plus `M2 10h16M10 2c3 3 3 13 0 16M10 2c-3 3-3 13 0 16`, then "EN", then a 10u chevron `M4 7l6 6 6-6`.

### Navigation (`nav.main`, class `ld`)

- `position:absolute; top:36u; left:64u; right:56u; height:56u; display:flex; align-items:center`.
- **Brand** `a.brand > b`: "HALDEN PEAKS", Playfair 400, 40u, letter-spacing .01em, line-height 1.
- **Links** `.links`:
  - `position:absolute; left:410u; display:flex; gap:41u; font-size:16u; font-weight:500`.
  - Items: Chalets (class `on`), Amenities, Architecture, Location, Gallery.
  - Each link has `padding-bottom:8u`.
  - `a.on::after` is a 2u lavender underline across the full link width at the bottom.
- **Book** `a.book` "BOOK A VIEWING":
  - Box: `position:absolute; right:66u; top:4u; width:212u; height:47u`, flex centred, `padding-left:.24em`.
  - Style: lavender background, `#1f2f5c` text, 14u, letter-spacing .24em, weight 600.
- **Burger** `button.burger` (aria-label "Menu"):
  - `position:absolute; right:0; top:14u; width:30u; height:26u`, a flex column with space-between.
  - It holds three `<i>` bars, each 2u tall and white.

### Hero copy

- `.hero` sits at `left:62u; top:128u` and wraps `#heroIn` (class `ld`):
  - `.eyebrow` "Upper Valley": Playfair 28u, line-height 1.1.
  - `h1.h1` "LIVE ABOVE THE PINES.": Playfair 400, 95u, line-height .98, letter-spacing .005em, margin-top 4u, `white-space:nowrap`.
- `.dots` sit at `left:22u; top:302u` in a column with gap 19u. There are three 10u circles in `rgba(232,231,238,.55)`; the middle one (`on`) is white.
- `a.explore` "EXPLORE THE CHALETS":
  - Box: `right:124u; bottom:22u; width:232u; height:48u; white-space:nowrap`, flex centred.
  - Style: `border:1.5px solid rgba(255,255,255,.85)`, 13u, letter-spacing .2em, weight 500, `padding-left:.24em`.
- `a.round` (class `ld`, aria-label "Floor plans"):
  - Box: `right:55u; bottom:18u`, 54u circle, lavender background, a flex column centred with gap 5u.
  - Glow: `box-shadow:0 0 18u rgba(185,172,216,.45)`.
  - It holds three 18u×2u bars in `#1f2f5c` with radius 2px.

### Altitude rail (`.rail`, class `ld`, right side)

- `position:absolute; right:72u; top:158u; height:520u; width:0`.
- `.top` "02": centred on the rail, 17u, weight 600, letter-spacing .04em.
- `.line`: `top:30u` to bottom, 1.5px wide, `rgba(255,255,255,.8)`.
- `.word` "ALTITUDE": `top:178u`, `translate(-50%,-50%) rotate(-90deg)`, 14u, weight 600, letter-spacing .2em, padding 0 8u, nowrap.
- `.dot`: `top:267u`, 16u white circle centred on the line.
  - `box-shadow:0 0 0 4u rgba(185,172,216,.55), 0 0 16u rgba(255,255,255,.8)`.
- `#railLab` (`.lab`): a rolling label slot.
  - Box: `right:26u; top:267u; translateY(-50%); height:24u; overflow:hidden; text-align:right`.
  - Spans are 19u, weight 600, line-height 24u. Class `small` makes a span 12u with letter-spacing .2em.
  - Spans transition `transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s`.
- `#stat` (`.stat`): "245 m²" in Playfair 22u, with a `<small>` "INTERIOR" below (Montserrat 10u, letter-spacing .24em, margin-top 3u).
  - Position: `right:24u; top:330u`, right-aligned.
  - Hidden state: `opacity 0; translateX(10u)`. Class `show` brings it in over .5s.

### Floor counter (`#counter`, `.counter`, class `ld`, bottom left)

- `left:64u; bottom:16u; line-height:1`.
- `#cSm` (`.sm`): rolling slot, 14u, letter-spacing .2em, weight 500, height 17u, overflow hidden. Its spans are absolutely positioned at top 0, nowrap.
- `.big`: a flex row aligned to the end with gap 12u.
  - Collapsed state: `height:0; overflow:hidden; opacity:0`, with `transition: height .55s cubic-bezier(.2,.8,.2,1), opacity .45s, margin .55s`.
  - Class `big-on` on the counter sets `height:42u; opacity:1; margin-top:8u`.
  - `#cWord` (`.bigword`): 34u, weight 300, letter-spacing .06em.
  - `#cNum` (`.num`): rolling digits, 40u, weight 400, fixed box 62u×42u, overflow hidden. Its spans are absolute at bottom-left.
  - Counter spans transition `transform .28s cubic-bezier(.2,.8,.2,1), opacity .28s`.

### Bottom captions

- `#info` (`.info`): `right:130u; bottom:36u`, 12u, letter-spacing .22em, weight 600, flex with gap 10u.
  - It holds a 10×14u left chevron (`M8 1L2 7l6 6`, stroke white width 2) and `#infoT`.
  - Opacity 0, with class `show` fading to 1 over .5s.
- `#dashes` (`.dashes`): centred, `bottom:40u`, gap 8u, opacity transition .5s.
  - Five 26u×2px bars in `rgba(255,255,255,.35)`.
  - The active bar (`on`) is white and 40u wide; bars transition background and width over .4s.
- `#resi` (`.resi`) "THREE-BEDROOM RESIDENCE": centred, `bottom:66u`, 12u, letter-spacing .24em, weight 600, nowrap, opacity transition .5s.
- `#tl` (`.tl`): the golden-hour timeline.
  - Box: `left:330u; right:400u; bottom:30u; height:30u`, opacity transition .5s.
  - `.ln`: 1px line at `top:9u` in `rgba(255,255,255,.55)`.
  - Four ticks at 0, 33.3, 66.7 and 100%, labelled 16:00, 17:30, 19:00 and 20:30.
    - Each tick `.tk` is 1px×9u at top 5u, `rgba(255,255,255,.7)`.
    - Each label `.tt` sits at top 17u, centred, 10u, letter-spacing .1em, opacity .8.
  - `#scrub`: a 10u lavender dot centred on the line, `box-shadow:0 0 10u rgba(185,172,216,.9)`.
  - `#now`: `bottom:22u`, centred on the scrub position, 11u, letter-spacing .14em, weight 600, nowrap.

### Scene tags (`.tag`)

Nine tags, each with `data-k` (scene), `data-u`/`data-v` (point in the still, 0..1) and `data-in`/`data-out` (timeline window):

| Text | k | u | v | in | out |
|---|---|---|---|---|---|
| PRIVATE ARRIVAL | 1 | .305 | .70 | 2.15 | 2.62 |
| 24/7 SKI VALET | 1 | .74 | .66 | 2.25 | 2.62 |
| FIRESIDE BAR | 2 | .14 | .62 | 3.72 | 4.32 |
| CONCIERGE | 2 | .50 | .62 | 3.86 | 4.32 |
| RESIDENTS' LOUNGE | 2 | .85 | .70 | 4.0 | 4.32 |
| 32 · RESIDENCE | 3 | .55 | .42 | 5.8 | 6.45 |
| PANORAMIC RESIDENCE | 4 | .55 | .40 | 7.52 | 8.0 |
| INFINITY POOL | 5 | .38 | .80 | 8.72 | 9.02 |
| PRIVATE DINING | 5 | .84 | .62 | 8.8 | 9.02 |

Each tag is a column `span` / `i` / `b`, positioned with `left`/`top` in px and `transform:translate(-50%,-100%)`, so the dot sits on the point.
- **Span (the label):**
  - Style: `background:rgba(22,32,66,.55); backdrop-filter:blur(6px); border:1px solid rgba(255,255,255,.35); padding:6u 11u`, 11u, letter-spacing .2em, weight 600, nowrap.
  - Hidden: `translateY(8u) scale(.92)`.
  - Shown: `none`, over .5s `cubic-bezier(.2,.9,.25,1.25)` (a slight overshoot).
- **`i` (the stem):** 1px white (.8) stem whose height goes 0 → 44u over .45s with .1s delay `cubic-bezier(.2,.8,.2,1)`.
- **`b` (the dot):** 7u white dot with `box-shadow:0 0 8u rgba(255,255,255,.9)`, scale 0 → 1 over .35s with .3s delay.
- The tag itself fades in over .45s with class `show`.

### Finale (`#finale`)

- `.fin` sits at `left:62u; top:128u` and holds:
  - `.eyebrow` "Summit Level";
  - `h2.h1` "WAKE ABOVE / THE CLOUDS." (with a `<br>`), `white-space:normal; line-height:1.0`;
  - `p` "Forty-eight floors of timber, glass and alpine light.": 15u, margin-top 16u, `color:rgba(255,255,255,.9)`, max-width 460u, line-height 1.55;
  - `a.pv` "BOOK A PRIVATE VIEWING": inline-block, margin-top 14u, 12u, letter-spacing .24em, weight 600, `border-bottom:1px solid rgba(255,255,255,.6)`, padding-bottom 5u.
- `.fcta` sits at `right:124u; bottom:22u`, flex with gap 12u. It holds two links, each 48u tall with padding 0 26u, 13u, letter-spacing .22em, weight 600:
  - `.solid` "EXPLORE THE CHALETS": lavender background, `#1f2f5c` text;
  - `.ghost` "VIRTUAL TOUR": `border:1.5px solid rgba(255,255,255,.85)`.
- Every finale piece has class `fx`:
  - Hidden: `opacity:0; filter:blur(10px); transform:translateY(26u)`, each over .7s `cubic-bezier(.2,.8,.2,1)`.
  - `#finale.fin-on .fx` sets opacity 1, blur 0 and transform none.
  - Stagger: children 2, 3 and 4 of `.fin` get delays .08s, .16s and .24s; `.fcta` gets .32s.
  - `.fin` and `.fcta` have `pointer-events:none` until `fin-on`; then their links take clicks.

## 5. The ride engine

### Scroll to time

- `T_END = 10`.
- `target = clamp(scrollY / ((scrollHeight - innerHeight) * 0.96) * 10, 0, 10)`; the last 4% of the scroll is a rest at the end.
- Every animation frame: `cur += (target - cur) * 0.085`, snapping to target when closer than 0.0005. Then `render(cur)`.
- Under reduced motion, cur equals target and all CSS transitions are off.

### Scene stills

Each layer has keys `[t, opacity, scale, panX, panY]`. Pans are fractions of the viewport width and height.

- **Easing between keys:** `ease(x) = x<.5 ? 2x² : 1 - (-2x+2)²/2`.
- **Before the first key:** opacity is 0, unless that key is at t = 0.
- **After the last key:** opacity is 0, unless that key is at t = 10.

| k | keys |
|---|---|
| 0 | [0,1,1,0,0] [1.2,1,1.0,0,0] [1.8,1,1.38,0,-.19] [2.05,0,1.5,0,-.25] |
| 1 | [1.7,0,1.22,0,.1] [2.05,1,1.1,0,-.02] [2.6,1,1.3,0,-.066] [3.2,1,1.8,0,-.40] [3.45,0,2.1,0,-.46] |
| 2 | [3.15,0,1.0,0,0] [3.45,1,1.03,0,0] [4.3,1,1.12,0,0] [4.68,0,1.45,0,.22] |
| 3 | [4.45,0,1.4,0,-.2] [4.78,1,1.3,0,-.15] [5.9,1,1.04,0,0] [6.6,1,1.08,0,0] [7.0,0,1.12,0,0] |
| 4 | [6.45,0,1.06,0,0] [7.0,1,1.08,0,0] [8.0,1,1.14,0,0] [8.5,0,1.45,0,.22] |
| 5 | [8.2,0,1.45,0,-.22] [8.55,1,1.25,0,-.12] [9.0,1,1.05,0,0] [9.3,0,1.06,0,0] |
| 6 | [9.0,0,1.1,0,0] [9.3,1,1.05,0,0] [10,1,1.0,0,0] |

- **Night-still focus:** for k = 6, when the scaled image is wider than 1.3 × the screen, add `(.5 - f) * iw * sc / W` to panX. Use `f = .7` on screens narrower than 0.6 width/height (phones) and `.645` otherwise, so the tower stays in frame on portrait screens.
- **Pan clamp:** clamp `|panX| ≤ max(0, (iw*sc - W)/2/W)` and `|panY| ≤ max(0, (ih*sc - H)/2/H)`, so no edge ever shows.
- **Applying the values:** set `opacity`, `transform: translate(panX*W px, panY*H px) scale(sc)`, and `visibility: hidden` when opacity ≤ .001.
- The stills are what you see before a clip is decoded, and they stay under the flight canvas.

### Flight clips (scroll-scrubbed frame cache)

- **Spans:** clip c plays across `[[1.2,2.3],[2.45,3.7],[4.3,5.75],[6.45,7.5],[8.0,8.7]][c]`, frame `round(p * (n-1))`.
  - From the end of a span until the next span starts, the canvas holds that clip's last frame, which equals the next still.
  - After clip 4 the hold lasts until 9.3.
  - Before 1.2 the canvas is hidden and the crisp hero still shows.
- **Fade:** canvas opacity is 1 until 9.0, then fades linearly to 0 at 9.3 to reveal the night still.
- **Decoding:**
  - An inline Blob worker does `fetch` → mp4box demux (`setExtractionOptions(track, null, {nbSamples:100000})`) → `VideoDecoder`.
  - The decoder config is the track codec, the coded size, and a description taken from the avcC box written to a DataStream, minus its 8-byte header.
  - Every decoded frame goes through `createImageBitmap` to one of 3 JPEG encoder workers, which draw it to an OffscreenCanvas at 1600×900 (1280×720 when the shorter screen side is under 820 px) and post `convertToBlob({type:'image/jpeg', quality:.88})`.
  - Back-pressure: at most 16 frames in flight and a decode queue of 6.
  - Blobs stream to the page in order of arrival. `avail` counts the contiguous frames ready.
  - Clips load two at a time in ride order: (0, 1), then (2, 3), then 4.
- **Main thread:**
  - It keeps an LRU of ImageBitmaps: 70 entries, 40 on small screens, with at most 6 `createImageBitmap` decodes in flight.
  - It asks for every frame between the shown frame and the frame the scroll target maps to, plus 12 more, plus the first or last 8 frames of the next clip when the target is in another clip.
  - When the exact frame isn't ready, it draws the nearest decoded neighbour within 5 frames, or else the last drawn bitmap.
  - It draws cover-fit (`s = max(W/bw, H/bh)`, centred), and only when the bitmap or the canvas size changes.
- **flightOn:** true while the canvas opacity is 1. While it is on, tags of scenes 1–5 map their point through the unzoomed cover still (scale 1, no pan), because the clip's hold frame is that still.

### UI per time (t = cur)

- **Hero copy:**
  - `hk = clamp((t-1.2)/.45)`.
  - `.hero`: opacity `1-hk`, `filter: blur(8hk px)`, `translateY(-30hk px)`.
  - Dots and Explore do the same, multiplied by the entrance factor `ie`, plus `(1-ie)*16px` drift.
  - Pointer events are off when hk > .5.
- **Counter:**
  - The small slot rolls between "VALLEY LEVEL" (t < 8.1) and "SUMMIT LEVEL".
  - `big-on` when t ≥ 1.7.
  - Before 4.35 the big line reads "GROUND FLOOR" with the number hidden. After that it reads "LEVEL" plus a two-digit rolling number:
    - steps at 4.35→01, 4.6→02, 4.85→03, 5.0→08, 5.12→14, 5.24→21, 5.36→27, 5.46→33, 5.56→34, 5.66→36, 5.76→32, holding 32 until 6.45;
    - then `32 + floor((t-6.45)/1.05*16)` up to 48 at 7.5.
  - Digits roll up when the level rises and down when it falls.
- **Info caption:** shown for 1.7 ≤ t < 9.25. It reads "24/7 SKI VALET" before 5.5, then "245 m² · 3 BEDROOMS".
- **Dashes:** shown for 1.7 ≤ t < 5.55. The active dash is 0 (t < 3.3), 1 (< 4.35), 2 (< 6.6), 3 (< 8.1), else 4.
- **Rail label** (rolling, direction follows the scroll):
  - "01" (normal size) before 1.7;
  - then, in the small style: ARRIVAL (< 3.4), LOUNGE (< 4.35), FACADE (< 5.6), RESIDENCE (< 6.9), PANORAMIC (< 8.3), ROOFTOP (< 9.25);
  - then "01" again.
- **Stat:** shown for 4.75 ≤ t < 5.6.
- **Residence caption:** shown for 5.6 ≤ t < 8.1.
- **Timeline:** shown for 5.6 ≤ t < 9.25.
  - Progress `f = clamp((t-5.6)/3.65)` positions the scrub dot and the now label at `f*100%`.
  - The label reads `HH:MM · PHASE`: the time is 16:00 + round(f × 270) minutes, and PHASE is GOLDEN HOUR (t < 7.0), SUNSET (< 8.2) or DINING.
- **Tags:**
  - Each frame, map (u, v) of scene k to the screen: `x0 = (W-iw)/2 + u*iw`, `y0 = (H-ih)/2 + v*ih`, then `x = W/2 + (x0-W/2)*sc + panX*W`, `y = H/2 + (y0-H/2)*sc + panY*H`, using the layer's current values.
  - Clamp x to `[tagWidth/2 + 8, W - tagWidth/2 - 8]` so labels never leave the screen.
  - `show` when inside the tag's window and the layer opacity is above .4.
- **Finale:** `fin-on` when t ≥ 9.25.
- **Light trace:**
  - While the night still is visible, place `#trace` from point (.7715, .17) to (.7715, .875) of scene 6: left = x, top = top y, height = the difference.
  - `scaleY(ease(tk))` with `tk = clamp((t-9.5)/.5)`, opacity `min(1, 3tk)`.
- **Roller slots:**
  - A new span starts at `translateY(±100%)` with opacity 0. Two rAFs later it moves to `none` and opacity 1.
  - The old span leaves to `∓100%` with opacity 0 and is removed after 320 ms.

### Load entrance (once)

The `.ld` pieces start at opacity 0. When the hero image has decoded (failsafes at 2.5 s and 4 s), add `ready` (`.ready .ld{opacity:1}`) and play WAAPI animations: `duration 1000ms`, easing `cubic-bezier(.2,.8,.2,1)`, `fill:'backwards'`, from `opacity 0, translateY(y)` to none. Elements that rise more than 20 px also start at `blur(10px)`.

| Element | Delay | y |
|---|---|---|
| `.util` | 0 | -14px |
| `nav.main` | 50ms | -14px |
| `#heroIn` (eyebrow + headline) | 180ms | 28px, with blur |
| `#rail` | 350ms | 0 |
| `#counter` | 550ms | 16px |
| `.round` | 600ms | 16px |

The dots and the Explore button fade in from the render loop: `ik = clamp((now - introAt - 450)/900)`, `ie = 1-(1-ik)³`. This keeps scroll scrubbing in control of them.

## 6. Small screens

The media query is `(max-width:820px), (orientation:portrait) and (max-width:1024px)`. It defines `--m` and changes:

- **Hidden:** `.util`, `.links` and `.dots`.
- **Nav:** `top:18m; left/right:20m; height:44m`.
  - Brand: left-aligned, 21m.
  - Book: `right:42m; top:7m`, auto width, height 32m, padding 0 10m, 9m type, letter-spacing .14em, nowrap.
  - Burger: `top:11m`, 24×20m, bars 2px.
- **Hero and finale:** `left/right:20m; top:92m`.
  - Eyebrow 19m.
  - `.h1` 46m, wrapping, line-height 1.02.
  - Finale paragraph 13m with no max width, margin-top 10m; `.pv` 11m.
- **Explore:** moves under the headline at `left:20m; top:232m`, 214×42m, 11m type.
- **Round button:** `right:20m; bottom:20m`, 46m, bars 16m, gap 4m.
- **Rail:** `right:24m; bottom:150m; height:300m`.
  - Top label 13m; line from 22m.
  - Word at 100m, 11m.
  - Dot at 180m, 12m.
  - Label at 180m with `right:18m`, height 20m, spans 14m (small 10m).
  - Stat at 220m, 17m (small 9m).
- **Counter:** `left:20m; bottom:20m`.
  - Small line 11m, height 14m.
  - Big line 32m tall, margin 6m; word 24m; number 46×32m at 30m.
- **Info:** `right:20m; bottom:80m`, 10m type, gap 6m, chevron 8×11m.
- **Dashes:** `bottom:132m`; bars 18m wide, active 28m.
- **Tags:** span 9m with padding 5m 8m; stem 30m; dot 6m.
- **Residence caption:** `bottom:188m`, 10m.
- **Timeline:** `left/right:20m; bottom:116m`; tick labels 9m; now label 10m.
- **Finale CTAs:** `left:20m; top:330m`, wrapping; height 40m, padding 0 14m, 10m type.
- **Trace:** 3m wide.

## 7. Acceptance checklist

- At the top, the hero still is crisp and still. The headline, nav, rail and counter come in with the staggered entrance, and the dots and Explore follow.
- Scrolling down plays one continuous camera flight, forwards and backwards with the scroll and with a soft lag: tower → canopy → lobby → facade (counter 01 → 36 → settles on 32, with the 245 m² stat) → climb to 48 at sunset → rooftop pool → fade to the night tower.
- Tags pop in only while their scene holds still, and sit on the right spot.
- At the bottom, "WAKE ABOVE THE CLOUDS." and its line, link and two buttons rise out of a blur one after another, and a warm light line grows up the tower's right edge.
- No edge of a picture ever shows. On a portrait phone the night tower stays in view, and no label leaves the screen.
- There are no console errors, no failed requests, and both font families are loaded.