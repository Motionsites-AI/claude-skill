# N07: outdoor-store dashboard with a live 3D parka

Build a single-file, full-screen e-commerce **dashboard** for a fictional alpine-apparel marketplace called **N07**. The page has no scroll on desktop. It fills the viewport with a rounded-card grid on a deep glacier-blue background:

- **Top bar:** a round logo, "About" and "Guides" pills, a centred "Shop →" pill, and search, cart and account circles.
- **Left column:**
  - A wide pale-ice **brand card**: a huge "N07" wordmark, an "About N07 +" pill, and two meta lines.
  - Under it, two square cards:
    - **"New collection":** a looping aerial drone video of a dawn-lit glacier peak.
    - **"Future by Rime":** a winter boot photo.
- **Right column:** a tall blue **product panel**, which is the hero. A real **3D parka** (GLB model, rendered with three.js) spins on a turntable. The panel also holds:
  - "NEW IN / Parka / Arctic Summit" text with M/L size chips
  - arrow buttons at the lower left
  - a vertical thumbnail strip at the top right with front and back renders of the model
  - a big "+" button at the lower right

**Interactions:**
- You can drag or mouse-wheel the parka to spin it, with inertia.
- The thumbnails glide it to its front or back, and the arrows flip it half a turn.
- Auto-spin resumes 2.6 s after you stop.
- Pressing "+" makes a snapshot of the parka shrink and arc into the cart icon. The cart bumps and a count badge pops in.

Use plain HTML, CSS and JS in one `index.html`. The only library is three.js 0.170.0, from jsDelivr via an import map.

---

## 1. Fonts

- **Michroma 400:** the wide, squared tech display face. Use it for the "N07" wordmark and the "Parka" title, via the class `.mark{font-family:"Michroma",sans-serif;font-weight:400;line-height:1}`.
  - Google Fonts: `https://fonts.googleapis.com/css2?family=Michroma&display=swap`
  - Direct woff2 (latin): `https://fonts.gstatic.com/s/michroma/v21/PN_zRfy9qWD8fEagAPg9pTk.woff2`
- **Lexend, variable 100–900:** used for all other UI text. Body: `font-family:"Lexend",system-ui,sans-serif; -webkit-font-smoothing:antialiased`.
  - Google Fonts: `https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap`
  - Direct woff2 (latin): `https://fonts.gstatic.com/s/lexend/v26/wlpwgwvFAVdoq2_v-6QU.woff2`
- The standalone file embeds both fonts as base64 woff2 `@font-face` rules with `font-display:swap`.

## 2. Colours

| Token | Value | Use |
|---|---|---|
| Page bg | `radial-gradient(120% 90% at 50% -10%, #2f5a7b 0%, #224d6c 45%, #1b4361 100%)` | body |
| `--white` | `#f2f8fc` | default text |
| `--card` | `#e1eef8` | brand and small cards |
| `--ink` | `#0f2a3d` | card text, account icon stroke |
| `--ink2` | `#1d3d55` | card headings, meta text, globe |
| `--deep` | `#173f5c` | logo, About N07 pill, strip dot |
| Wordmark | `#1d4766` | "N07" |
| Product panel | `linear-gradient(180deg,#36607f 0%,#2a5574 55%,#24506f 100%)` + `inset 0 0 0 1px rgba(255,255,255,.07)` | hero panel |
| Card "+" | `#2e6390` (hover `#245278`, scale 1.06) | small-card plus buttons |
| Active capsule / chip | `#e9f2f9` / `#eef3f9` with text `#194560` | selected thumbnail, selected chip, cart badge |
| Divider | `#9db3c4` | 1 px line between the metas |
| Photo well | `#cfe0ee` | behind card media |

## 3. Scale unit and layout

- `--u: min(100vw / 1440, 100vh / 900)`. Every size below is written as N, meaning `calc(N * var(--u))`, so the whole dashboard scales as one 1440×900 artboard.
- `.app`:
  - `height:100vh; padding:26 28; display:grid; grid-template-rows:auto 1fr; gap:16`.
  - Body has `overflow:hidden`.
- `.main`: `grid-template-columns:47.6fr 52.4fr; gap:14`.
- `.left`: `grid-template-rows:42.3fr 57.7fr; gap:10`.
- `.duo`: two equal columns, gap 10.
- Every grid child has `min-height:0`.

### 3.1 Top bar (`header.tbar`, flex, gap 12, items centred)

Order: logo · About · Guides · flex spacer · Shop · flex spacer · search · cart · account.

- **Logo:** 56 circle, bg `--deep`, ring `0 0 0 4 rgba(255,255,255,.14)`. It holds a 20 px four-point star (`M8 0c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8z`, fill `#f4f9fd`).
- **Nav pills** (`.navp`):
  - Height 52, padding 0 32, radius 26, bg `rgba(255,255,255,.12)`, font 18, letter-spacing .02em.
  - Hover bg `rgba(255,255,255,.22)`, with a .25 s transition.
  - **Shop** has right padding 8 and a 38 circle holding a 17 px arrow (`M2 7h10M8 3l4 4-4 4`, stroke 1.5).
- **Icon circles** (`.ic`):
  - 56 circle, bg `rgba(14,46,70,.55)`, inset ring `inset 0 0 0 4 rgba(255,255,255,.13)`, 21 px icons with stroke `#f4f9fd`.
  - **Search:** circle r 5.5 plus a handle.
  - **Cart:** `M1.5 2.5h2.2l1.8 9h8.3l1.7-6.5H5` and two wheels r 1. It is `position:relative` and holds the badge.
  - **Account** (`.ic.me`): bg `#e8f2f9`, outer ring `0 0 0 4 rgba(255,255,255,.18)`, dark stroke `#0f2a3d` (head r 3.3 + shoulders), hover `#fff`.
- **Cart badge** (`#badge`):
  - Absolute at right -3 px, top -3 px. Min-width 18 px, height 18 px, padding 0 5 px, radius 9 px.
  - bg `#eef3f9`, colour `#194560`, 11 px 600, centred text, shadow `0 2px 6px rgba(10,30,50,.3)`.
  - Hidden at first (`opacity:0; scale(.4)`). `.show` turns it visible with `opacity .25s, transform .35s cubic-bezier(.34,1.56,.64,1)`.

### 3.2 Brand card (`.card.brand`)

- **Card:** bg `--card`, radius 34, `inset 0 0 0 1px rgba(255,255,255,.7)`, text `--ink`.
- **Wordmark:** "N07" in Michroma 88, letter-spacing .14em, colour `#1d4766`, at left 36, top 34.
- **"About N07 +"** at right 30, top 34:
  - A pill: height 46, radius 23, bg `--deep`, text `#eef5fb` 16, padding 0 32 0 20.
  - A 46 circle overlaps it by −14, same bg, ring `0 0 0 3 var(--card)`, with a 16 px white "+".
- **Metas row** at left 36, right 30, bottom 30 (flex, gap 18, centred):
  - a 28 globe icon (circle, meridian ellipse rx 4.2, three latitude lines, stroke `#1d3d55` 1.2)
  - `N07 Marketplace<br>ONLY TOP MAKERS`
  - a 1 px `#9db3c4` vertical line with margin 0 14
  - `Alpine and expedition apparel<br>F/W COLLECTION`
  - Meta text: 16 / line-height 20, colour `--ink2`.

### 3.3 Small cards (`.card.sm`)

- **Heading `h3`:** 21, weight 500, `--ink2`, at left 36, top 26. Texts: "New collection" and "Future by Rime".
- **Media well `.ph`:** absolute at left 10, right 10, top 64, bottom 10; radius 28; overflow hidden; bg `#cfe0ee`.
- **"+" button:** 50 circle, bg `#2e6390`, white 17 px plus, at right 28, bottom 25.
- **New collection media:** three stacked layers, all `position:absolute; inset:0; width/height 100%; object-fit:cover; object-position:52% 40%`.
  1. Still image (shown first, and kept for reduced motion): `https://motionsites-ai.github.io/parka-3d-dashboard/assets/peak.webp` (a 16:9 dawn panorama of snowy alpine peaks above a sea of cloud). It is also the clip's first frame.
  2. and 3. Two `<video muted playsinline preload="auto">` elements, both on the same clip (1920×1080, 25 fps, 5.2 s, a slow forward drone push toward the pink-lit peak, with snow blowing off the ridge): `https://motionsites-ai.github.io/parka-3d-dashboard/assets/peak-loop.mp4`. Both start at `opacity:0`.
- **Future by Rime image:** `https://motionsites-ai.github.io/parka-3d-dashboard/assets/boot.webp`, `object-fit:cover; object-position:58% 60%`. It shows a pale grey-white strapped winter boot standing in powder snow, with blue peaks behind.

### 3.4 Product panel (`section.prod#prod`), the hero

**Panel**
- Radius 38, the gradient above, `overflow:hidden`.
- `cursor:grab` (`.grabbing` → `grabbing`); never hide the cursor.
- `touch-action:pan-y; user-select:none`.

**3D canvas**
- `canvas#turn` fills the panel (absolute inset 0).
- It starts at `opacity:0` and fades to 1 over .8 s `cubic-bezier(.22,.61,.36,1)` once the model is ready (class `.ready`).

**Loading ring** (`.load3d`)
- Centred at 49% / 47%: a 44 px SVG rotated −90°.
- Track circle r 19, stroke `rgba(255,255,255,.18)` 2.5. Progress arc r 19, stroke `#eef3f9`, round cap, `stroke-dasharray:119.4`, dashoffset `119.4*(1-loaded/total)`.
- A label under it shows "NN%" (12 px, letter-spacing .08em, `rgba(235,244,250,.8)`).
- When the model is ready it fades out (`.done{opacity:0}`, .5 s).

**Info block** (`.info`, at left 30, top 37%, z 2)
- "NEW IN" outline pill: height 29, padding 0 12, radius 15, 1 px `rgba(255,255,255,.75)` border, 13.5 / 500, letter-spacing .02em.
- **"Parka":** `h1.mark`, Michroma 64, margin-top 14, `#f2f8fc`.
- **"Arctic Summit":** 20, margin-top 12, `#e5eff7`.
- **Size chips** "M" and "L":
  - 36 circles, 1 px `rgba(255,255,255,.7)` border, 14 px text, gap 8, margin-top 16.
  - Hover bg `rgba(255,255,255,.14)`.
  - Selected `.on`: bg `#eef3f9`, text `#194560`. M starts selected; clicking selects one and sets `aria-pressed`.

**Arrows** (`.arrows`, at left 30, bottom 28, gap 4)
- Two pills, 56×48, radius 24, bg `rgba(120,160,190,.38)`, hover `rgba(255,255,255,.22)`.
- 18 px arrows, white stroke 1.6: Previous `M14 8H2M6 4L2 8l4 4`, Next `M2 8h12M10 4l4 4-4 4`.

**Thumbnail strip** (`.strip`, at right 18, top 2)
- 108 wide, padding 12 10 44, radius 54, bg `rgba(150,180,204,.30)`, column flex, gap 14.
- Two `<button class="th">` capsules, 88×134, radius 44, 1.5 px `rgba(235,244,250,.75)` border, transparent bg.
  - Transitions: bg .45 s `cubic-bezier(.22,.61,.36,1)`, border .45 s. Hover bg `rgba(255,255,255,.12)`.
  - The side facing the camera gets `.on`: bg and border `#e9f2f9`.
  - Each holds an `<img>` with `object-fit:contain`. Its src is a PNG data URL rendered from the 3D model (front = 0 rad, back = π), see §5.
- A strip dot at the bottom centre: 16 circle, bg `--deep`, ring `0 0 0 4 rgba(255,255,255,.35)`, bottom 14.

**Big "+"** (`.bigplus`, at right 22, bottom 22)
- 92 circle, 1.5 px `rgba(235,244,250,.6)` border, 24 px white plus, hover bg `rgba(255,255,255,.1)`.
- `aria-label="Add to bag"`.

## 4. The 3D model

- **Asset:** a PBR GLB, meshopt-compressed (so the decoder is required): `https://motionsites-ai.github.io/parka-3d-dashboard/assets/parka.glb` (1.6 MB).
- **Look:** a white puffer parka with quilted baffles, slate-blue (`~#4d78a8`) shoulder yokes, upper sleeves and cuff bands, a slate chest pocket with a black zip and a small black patch, black zip pulls and snaps, and an attached hood with a slate lining.

**Import map**

```html
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
```

Imports: `GLTFLoader`, `RoomEnvironment`, and `MeshoptDecoder` (`three/addons/libs/meshopt_decoder.module.js`), needed for the compressed GLB.

**Renderer and scene**
- **Renderer:**
  - `WebGLRenderer({canvas, antialias:true, alpha:true})` (transparent, so the panel gradient shows through).
  - `outputColorSpace = SRGBColorSpace`, `toneMapping = ACESFilmicToneMapping`, `toneMappingExposure = 1.05`.
  - Pixel ratio `min(2, devicePixelRatio)`.
- **Environment:** `PMREMGenerator.fromScene(new RoomEnvironment(), 0.04).texture`.
- **Lights:**
  - `HemisphereLight(0xe8f2ff, 0x1a3a55, 0.6)`
  - key `DirectionalLight(0xffffff, 1.6)` at (2,3,4)
  - rim `DirectionalLight(0xbfd8ff, 0.9)` at (−3,2,−3)
- **Camera:** `PerspectiveCamera(24°, panelAspect, 0.1, 100)` at (0,0,10).

**Fit**
- On load, centre the model on its bounding-box centre and put it in a `pivot` group. Set `fitH = box height` and every mesh material's `envMapIntensity = 0.9`.
- On every resize (`ResizeObserver` on the canvas):
  - `vh = 2·tan(12°)·10` (the visible height at z 0).
  - `pivot.scale = vh·frac / fitH`, `pivot.position = ((cx−.5)·vh·aspect, (.5−cy)·vh, 0)`.
  - **Desktop:** `frac .79, cx .49, cy .47`, so the parka is about 79% of the panel's height, slightly left of centre and above the middle.
  - **Stacked layout:** `frac .66, cx .5, cy .6`.
- **Progress:** the loader's `onProgress` drives the ring. On load, render the thumbnails, add `.ready` to the canvas and `.done` to the ring.

## 5. Thumbnails rendered from the model

- A second offscreen `WebGLRenderer` (`preserveDrawingBuffer:true`, same colour settings, pixel ratio 1, size 176×268) with its own `PerspectiveCamera(24°, 176/268)` at z = `(height·0.72)/tan(12°)`.
- Temporarily reset the pivot to scale 1 at the origin, render it at rotation 0 and at π, and write each frame to `#th1` / `#th2` as `toDataURL('image/png')`. Then restore the pivot and dispose of the renderer.

## 6. Motion and interaction (one rAF loop)

**State:** `angle`, `vel` (rad/s), `target` (null or rad), `resumeAt` (ms), `drag`.

**Constants**
- `PERIOD = 3.3 s` per turn, so `SPIN = 2π/3.3 ≈ 1.904 rad/s`.
- `IDLE = 2600 ms`.
- Every interaction calls `hold()`, which sets `resumeAt = now + 2600`.

**Each frame** (`dt = min(0.12, frameΔ s)`):
1. While dragging, the pointer sets the angle directly.
2. Else, if `target` is set: `angle += (target−angle)·(1−e^(−5.5·dt))`. Snap to the target and clear it when within 0.002 rad. This gives about a 0.8 s glide.
3. Else, if `|vel| > 0.02`: apply inertia, `angle += vel·dt; vel *= e^(−2.6·dt)`.
4. Else, auto turntable: once `now > resumeAt`, `angle += SPIN·dt·min(1, (now−resumeAt)/900)`. The spin ramps back up over 0.9 s instead of snapping to full speed.
5. Set `pivot.rotation.y = angle` and render.
6. Front or back: when `cos(angle) ≥ 0` the front thumbnail gets `.on`, otherwise the back one does. The capsule highlight therefore flips as the parka turns, including during auto-spin.

**Drag** (pointer events on `#prod`, ignoring presses on any `button`)
- `pointerdown` (left button): clear `target` and `vel`, call `hold()`. For a mouse, capture the pointer at once and add `.grabbing`.
- **Touch:** wait for 6 px of movement. If it is mostly vertical, drop the drag so the page scrolls; if horizontal, capture and spin.
- `pointermove`: `da = dx·0.011` rad per px; `angle += da`; `vel = vel·0.4 + (da/dt)·0.6`.
- `pointerup` / `pointercancel`: if the last move was more than 90 ms ago, zero `vel` (no fling after a pause). Release and call `hold()`.

**Wheel** (desktop layout only; `passive:false`)
- Call `preventDefault()` and clear `target`.
- `d` = whichever of deltaY or deltaX is larger (×16 for line mode). `vel += d·0.02`, clamped to ±14 rad/s, then `hold()`.
- In the stacked phone or tablet layout the wheel is ignored, so the page scrolls normally.

**Thumbnails:** `target` = the nearest equivalent of 0 (front) or π (back) to the current angle, `base + round((angle−base)/2π)·2π`, so it takes the short way round. Zero `vel`, call `hold()`.

**Arrows:** `base = target ?? round(angle/π)·π`. Next sets `target = round(base/π)·π + π`; Previous subtracts π. Zero `vel`, call `hold()`.

## 7. Add to bag: the parka flies into the cart

On a `.bigplus` click:

1. **Press:** the button scales 1 → .86 → 1 over 380 ms, `cubic-bezier(.34,1.56,.64,1)`.
2. **Snapshot:** call `hold()`, which pauses the auto-spin. Project the eight corners of `Box3.setFromObject(pivot)` through the camera to get the parka's on-screen rectangle, clamped to the canvas. Call `renderer.render()`, then at once `drawImage` that region of the canvas, at device pixels, into a new 2D canvas and turn it into an `<img>`. This is a copy of the parka at its current angle.
3. **Structure:** three nested fixed `div`s at the parka's rectangle (`.fly`, `z-index:50`, `pointer-events:none`, and a `drop-shadow(0 10px 18px rgba(8,28,45,.35))` on the image). They are an X mover, a Y mover and a scaler.
4. **Path:** the movers travel `tx, ty` = cart centre − parka centre, with `ty` clamped so the target is at least 18 px from the top. All three animations last 1150 ms with `fill:forwards`:
   - **X:** holds 0 until 30%, then eases `cubic-bezier(.5,0,.3,1)` to `tx`.
   - **Y:** lifts to `−4%` of the parka height by 30%, then eases `cubic-bezier(.2,.75,.4,1)` to `ty`. Y rises faster than X moves, so the path curves up and over into the cart.
   - **Scale:**
     - 1 → .42 by 30% (`cubic-bezier(.3,0,.2,1)`): it shrinks in place first.
     - then to `endS·1.6` by 86% (`cubic-bezier(.45,0,.55,1)`)
     - then to `endS` while the opacity goes 1 → 0
     - `endS = max(.04, cartWidth·.75 / parkaHeight)`
5. **Dim:** at the same time the real canvas dims, opacity 1 → .55 at 25% → 1, over 700 ms ease-out.
6. **Land:** on finish, remove the copy, `count++`, set the badge text and add `.show`.
   - The cart bumps: scale 1 → 1.22 (35%) → .94 (70%) → 1, 520 ms ease-out.
   - The badge pops 1 → 1.35 → 1 over 420 ms, after a 60 ms delay.

Reduced motion, `?still`, or a model that hasn't loaded yet: skip the flight and only bump the count.

## 8. New collection video loop (seamless)

- Two players crossfade. Set `X = 0.9 s`.
- **Start:** play player A on top (z 2). Its opacity goes to 1 on its first `playing` event, until then the still shows.
- **Each frame:** when `A.currentTime ≥ duration − 0.95`:
  - B restarts at 0 with z 1, opacity 1, playing.
  - A, on top, fades opacity 1 → 0 linearly over 900 ms, then pauses with z 0.
  - Swap the roles. Re-arm after 960 ms.
- One cycle lasts about 4.3 s and the fade hides the jump from the clip's end back to its start.
- Resume on `visibilitychange`. Reduced motion or `?still`: no playback, only the still.

## 9. Entrance

- `body` starts with class `pre`; `.pre [data-r]{opacity:0}`. The elements with `data-r`, in DOM order:
  - About, Guides, Shop
  - N07, About N07, both metas
  - both card headings
  - NEW IN, Parka, Arctic Summit
  - M, L
- After `document.fonts.ready` (with an 1800 ms failsafe), each one animates with WAAPI: from `opacity 0, translateY(10px), blur(4px)` to its rest state. Duration 1000 ms, delay `120 + i·45` ms, `cubic-bezier(.22,.61,.36,1)`, `fill:backwards`. Then remove `pre`.
- The 3D canvas fades in on its own when the GLB is ready.

## 10. Responsive

**Stacked layout:** `@media (max-width:820px),(max-aspect-ratio:4/5)`
- **Page:** `--u: min(100vw / 700, 0.92px)`; the body scrolls; `.app` has `height:auto`, padding 14 px, max-width 640 px, centred, gap 12 px.
- **Grid:** one column, gap 10 px. `.left` rows are `auto auto`.
- **Order:** the product panel moves first (`order:-1`), height `min(118vw, 600px)`, with `.info` at top 22.
- **Cards:** brand card height 230 (wordmark 66); small cards height 300.
- **Minimum text sizes:** meta `max(11.5px, 15u)`, card headings `max(13px, 19u)`, NEW IN `max(11px, 13.5u)`, About pill `max(12px, 16u)`, nav `max(12px, 18u)`.
- **Chips:** `max(30px, 36u)` circles.
- **3D fit and loader:** the 3D fit switches to `.66 / .5 / .6`, and the loader moves to 50% / 60%.

**Phones:** `@media (max-width:480px)`
- `.app` padding 10 px; top bar gap 4 px.
- Nav pills: height 36 px, padding 0 10 px (Shop's right padding 3 px), arrow circle 28 px.
- Logo and icon circles: 36 px, with 15 px icons.
- "Parka" 44 px, "Arctic Summit" 15 px.

Touch: horizontal swipes spin the parka, vertical swipes scroll the page. Checked at 1440×900, 768×1024 and 390×844 with no overflow.

## 11. Reduced motion and `?still`

- `prefers-reduced-motion: reduce` or `?still`: no text entrance, no video playback (the still shows).
- The turntable doesn't auto-spin (the angle starts at 0, front view), but drag, wheel, thumbnails and arrows still work.
- Add to bag only bumps the badge.
