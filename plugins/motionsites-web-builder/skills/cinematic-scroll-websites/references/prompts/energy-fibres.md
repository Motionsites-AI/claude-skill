# Energy Fibres: build brief

Build a full-screen, scroll-driven landing page for a fictional clean-energy grid platform called **Ambrel Grid**. The whole page is one fixed stage. A dark, warm near-black background shows thousands of glowing gold light fibres rendered in WebGL2. Scrolling does not move the page. It plays a single continuous story in which the fibres fan, form a wall, split into a brush, become a beam, twist into an hourglass, tighten into a looping tube that flies past the camera, and collapse into a radial iris. A product dashboard then rises out of the iris. There are four text moments: the hero, the platform, the solution, and the dashboard.

Everything is code. There are no images or videos, only three local font files.

---

## 1. Look and palette

| Role | Hex | Use |
|---|---|---|
| Stage | `#0e0904` | page and canvas background, a warm near-black |
| Fibre highlight | `#f7e6c4` | fibre cores, bright tips, node glows, bead sparks |
| Fibre gold | `#e7bd64` | main fibre body colour, icon rings, accents |
| Fibre deep | `#a56e36` | far ends and outer strands of every fan |
| Text | `#f5f4f7` | headings |
| Muted text | `rgba(245,244,247,.62)` | paragraphs |

- Colours go into the shaders in linear space (each channel squared). Fibres add up with additive blending (ONE, ONE), then get a tone curve `1 - exp(-c*0.95)` composited over the stage colour. Bright overlaps bloom to a warm white and never clip to flat yellow.
- Bloom is two levels of separable 9-tap Gaussian blur, at ¼ and ⅛ resolution, two passes each. Composite: `sharp + blur¼*0.26 + blur⅛*0.34`.
- Font: **Geist** 400/500/600, local woff2 files. Headings 400 with tight tracking (-0.022em, line-height 1.1). Eyebrows 500, uppercase, 0.24em tracking, with a 14px gold ring icon in front. Nav links 600, uppercase, 0.09em.
- Layout scales with `--u = min(100vw/1440, 100vh/900)`, so every size is `calc(N*var(--u))` from a 1440×900 design.

## 2. Page structure

- `#track`: an empty div whose height is the scroll length, `18 story-units × (0.22 × viewport height) + viewport height`.
- `#stage`: position fixed, inset 0, holds the canvas and all text blocks.
- **Nav** (fixed, 92u tall): logo on the left, made of three slanted gold bars (an SVG with a gold gradient `#f4d898 → #c8913f`) and "Ambrel Grid". Links PRODUCT · FEATURES + · SOLUTIONS · PRICING start at x = 615u. On the right is a dark pill "GET STARTED" (`rgba(40,36,32,.82)`).
- **Hero** (left 71u, vertically centred minus 185u):
  - eyebrow "GRID INTELLIGENCE"
  - H1 on two lines, "Next-Generation / Energy Networks", 50u
  - paragraph "A resilient platform for storage, routing and load balancing in real time. Plan, monitor and scale clean power without limits."
  - buttons: a white pill "GET STARTED" with a gold radial "+" disc, and a dark pill "REQUEST DEMO"
- **Section B** (left 71u, centre +66u): eyebrow "ABOUT THE PLATFORM", H2 "One Platform. / Endless Energy Possibilities." (38u), paragraph "We unify generation, storage and demand into a single solution — so you can focus on growth, not maintaining the grid."
- **Section C** (centred, centre +168u): eyebrow "THE SOLUTION", H2 "The Future of Clean Power / Starts Here" (34u).
- **Dashboard** (1262u wide card, `#151210`, 16u radius):
  - left sidebar: Dashboard (active, gold gradient), Generation, Storage, Transmission, Settings
  - KPI row: Total Output 19,270 MWh · Stored 284 MWh · Peak Load 1,140 MW · Credits 12.45K, with status chips "97%" and "Operations"
  - "Upcoming Payout" bar: $5,343.00 and "Request Payment →"
  - Output card: a bar chart of 5 descending gold 3D bars (86/58/36/24/14 %) with axis labels Apr 12–17
  - Latest News card with two items
  - Renewable Opportunities: four tiles, Wind Park 12.5 MW, Solar Park 24.0 MW, Hydro Unit 18.0 MW, Battery Hub 40.0 MWh

## 3. Scroll → story time

- **Smoothing.** Scroll position `s = scrollY / K`, with `K = 0.22 × innerHeight`, runs from 0 to 18. It is smoothed every frame with an exponential follow, `sSm = target + (sSm - target) * exp(-dt/150ms)`. That gives a Lenis-like glide.
- **Story time.** `sSm` maps piecewise-linearly to story time τ:
  - s: `0, 2.5, 3.0, 10.5, 11.1, 18.0`
  - τ: `3.2, 5.7, 7.0, 14.5, 15.7, 22.6`
- **Tracks.** Every animated value is a monotone cubic (Fritsch–Carlson) keyframe track over τ, with flat tangents at both ends. Values never overshoot, and every move starts and settles softly. Scrolling back plays everything exactly in reverse.

## 4. Fibre engine

### Camera

Perspective camera at z = 6, vertical FOV 30°. Screen ↔ world: `wx(sx) = (sx-0.5)·2·HW`, `wy(sy) = (0.5-sy)·2·HH`. The scene is mirrored, so fans point left.

### Strands

Each strand is an instanced triangle strip with 96 segments. Its centre-line is evaluated in the vertex shader, and the shader also checks the curve one step before and after it to get the screen-space normal for the ribbon width. Details:

- **Width.** `uWidth × DPR × (6/w) × (0.55 + 0.9·rand)` plus a depth-of-field blur width `|w − focus| × dof`. Alpha is reduced by the same ratio, so out-of-focus strands get wide and faint. Each object has its own focus distance: the hero fan stays sharp while the camera dollies in (`focus = 6 − dolly·0.9`), the brush starts soft (`focus = 6 + 2.8`, sharpening over τ 7.0–8.0), and the twist before the hourglass goes softly out of focus (`focus = 6 + 9` around τ 13.2–13.5).
- **Cross-section.** A gaussian body `exp(-x²·2.4)` plus a thin hot core `exp(-x²·14)`.
- **Seeds.** Each strand has two random vec4 seeds. They drive its angle, thickness, brightness, length, curve phase, flow speed and wave frequency.

### Fan mode (hero fan and node brush)

Each strand's path is integrated in 20 steps of arc length. The heading angle is the sum of three parts:

- **Early bend.** The strand bends towards its own target angle. The bend is a blend between `1-exp(-s/s0)` (a trumpet curve) and `1-exp(-(s/s0)²)` (a late bend), and the curl drifts on slightly further along the strand.
- **Travelling wave.** The wave is `sin(s·freq + phase − time·speed·1.4)`, with freq between 1.6 and 3.6 and amplitude between 0.06 and 0.2. It fades in over the first 35 % of the strand. **Strands are never static straight lines. They flow continuously, even when the user is not scrolling.**
- **Droop.** A gravity term pulls the strand downward along its length. The heading is capped at straight down (−1.62 rad), so drooping strands fall and never curl back on themselves.
- **Curl.** Some strands get an extra curl that grows along their length (`p1.w·(1−p2.z)·θ0·0.55·rand`), which softens a fan into a flowing wing instead of rigid rays.

The fan is also spread in depth on a slight azimuth (`az = (seed-0.5)·1.4`), so it reads as a 3D bundle. About 3.5 % of strands pass close to the lens and blur out softly.

**Growth reveals arc length**, so strands get longer from their origin. Nothing is ever scaled up. The tip fades over a soft 6 % band.

### Hero fan

- **Strands.** 300 strands. The angle distribution puts more strands at the outer bands, with 55 % snapped to 7 loose layers.
- **Origin.** The origin is at the right edge (x = 1.0, y = 0.55 on desktop and 0.36 in portrait). Length is 2.1 × the half-width; spread is 2.05.
- **Intro (time-based, not scroll).** Length grows on `[0.2,0]→[0.4,.26]→[0.6,.43]→[1.0,.72]→[1.5,.9]→[2.1,1]` seconds. The number of strands shown fills from 30 % to 100 % over 0.3–2.0 s.
- **Settle (1.9–3.0 s).** The part of the fan left of x = 0.47 dims to 30 % behind a ragged soft edge. Each strand ends at a slightly different x, offset by ±1.75 % per strand. **That ragged edge is the particle wall.**

### Particle wall

300 bead sprites sit on the hero strands. For about 62 % of them, the vertex shader walks the strand in 28 steps, finds where it crosses the wall x (the strand's own ragged offset minus 0.008), and places a soft glowing dot exactly there.

- **Dot size.** `(3 + r²·10) px × (6/w)`, capped at 13 px, and smaller on narrow screens.
- **Dot brightness.** Varies 0.7–1.9 × per dot, with a small ± horizontal jitter.

The wall is not a hard cut. **It is formed by the strands' own endings.** The remaining beads twinkle along the visible strands near the edge. About 7 % of the wall beads become big soft discs (7× size, capped at 110 px, 16 % alpha), so the wall has depth when the camera is close to it.

Later the brush builds a **second wall** the same way (W2, see beat 5), and the beam starts from that wall.

### Bokeh

30 large, soft, defocused gold discs (10–160 px, size `10 + r²·150`, alpha 0.42) drift slowly left and float gently up and down. They fade in during the intro, at 0.9–1.8 s, and fade out on scroll between τ 3.3 and 4.6. They also parallax slightly with scroll.

### Story beats (τ)

1. **3.2–4.6 · Push in, close to the wall.**
   - The camera dollies hard into the hero fan (z `0 → 0.5 → 2.4 → 3.2 → 3.5` at τ 3.2/3.6/4.0/4.4/5.4) and yaws to 0.18. The wall ends up close to the lens, with big soft beads.
   - The fan origin drops 0.25 of the screen and the strands get a stronger flowing wave (amplitude 0.012 → 0.23, curl 0 → 0.35), so the curtain reads as arching, flowing lines, not straight rays.
   - The wall drifts on `x 0.47 → 0.48 → 0.53 → 0.55` (τ 3.2/3.6/4.6/7.0), and its beads light up over τ 3.2–3.4.
   - The hero text slides up 75 % of the viewport and fades out (3.6–3.95).
2. **4.15–4.6 · The line.** A single bright line grows out of the right edge towards the wall. A soft glowing node appears where it meets the wall, at x 0.545 + 0.06.
3. **4.6–5.9 · The brush.**
   - The line passes the node and splits into a 460-strand brush with a trumpet neck. Length 1.3, spread 1.0, strong droop 2.2 (capped at straight down), half the strands above and half below the stem.
   - Reveal `0 → .2 → .38 → .52 → .68 → .86 → 1` at τ 4.6/4.7/4.85/5.0/5.2/5.5/5.9. All strands share the same stem up to the node.
   - It starts soft and slightly out of focus (width 2.8) and sharpens over τ 7.0–8.2 (width 1.9).
4. **4.8 · Section B.**
   - The eyebrow and heading scramble in. Each glyph resolves left to right in 0.028 s. Unresolved glyphs show random letters at 45 % opacity, and line 2 starts 0.27 s later.
   - The paragraph fades in over 0.35 s.
   - At τ 7.0–7.9 the block slides up and fades.
5. **7.0–9.8 · The camera pans and the brush becomes the main fan.**
   - The hero curtain thins out (spread × 0.38, density × 0.3, alpha × 0.75 over τ 7.0–8.4), its wave calms, and its wall glow fades (7.2–8.2). It shifts right after τ 9.2 and fades out by 11.6.
   - The brush lifts its droop (`2.0 → 0.9 → 0.2 → 0.1` at τ 7.0/7.6/8.2/9.2), opens up and down (spread `1.1 → 1.8 → 2.2`) and its node slides right and up to the top-right corner (x 0.6 → 1.08, y 0.5 → 0.18).
   - **Second wall (W2).** From τ 8.5 the brush's own strand endings form a new particle wall: a soft dissolve at x 0.38 that sharpens by τ 9.05, then drifts `0.49 → 0.52 → 0.58 → 0.62 → 0.7` (τ 9.1/9.25/9.8/10.5/11.5). Its beads glow over 8.55–9.0 and fade at 10.4–11.2.
6. **9.0–12 · The beam.**
   - Mode 1, 250 strands. The beam's line starts from the W2 wall at y ≈ 0.5 and grows left into a brush (reveal `0 → .2 → .45 → .8 → 1` at τ 9.0/9.3/9.6/10.0/10.4). Its anchor follows the wall (x `0.52 → 0.58 → 0.62 → 0.66 → 0.5`).
   - The brush becomes a long horn with radius 0.04 → 0.4 → 0.09. It rolls slowly counter-clockwise (0 → −0.35 rad by τ 12).
7. **12–14.5 · Twist and hourglass.**
   - The roll swings `−0.52 → −0.7 → −1.15 → −1.8 → −2.62 → −3.1 → −π` (τ 12.4/12.8/13.1/13.4/13.7/14.0/14.5).
   - Around τ 13.4 the bundle is a wide, soft, out-of-focus band leaning like "/" (ring radius 0.62), then the horn morphs into a ruled hourglass: straight strands between two rings whose ends are offset by a twist (0.6 → 2.75 rad), with ring radius 1.0 → 1.35.
   - The strands snap to 72 evenly ordered angles, so the waist reads as a dense, clean woven pinch with many thin lines. Width grows to 3.6 (× 0.8 for the hourglass).
8. **14.0 · Section C.** The text scrambles in centred under the hourglass, and slides up and fades at τ 15.75–16.45.
9. **15.7–16.4 · Collapse.** The ring radius collapses to 0.03 and the hourglass becomes one thin, bright, braided tube.
10. **16.0–18.6 · The tube flies past.**
    - The bundle morphs onto a Catmull-Rom path of 16 points, traced from the reference, with bundle radius 0.045 → 0.05. The path enters low left, loops up, curls down and exits right.
    - **Satin tube shading.** Each strand's position around the bundle (`ph = seed·2π`, `rim = |cos ph|²`) sets its brightness: the tube centre is 1.5× bright and its edges drop to 0.12×, so it reads as one solid glossy tube, not a hollow neon outline.
    - Scale `0.7 → 0.82 → 0.98 → 1.08 → 1.22 → 1.5 → 1.9` and push towards the camera z `0 → 0.6 → 0.9 → 1.4 → 3.0 → 4.4` (τ 16.0…18.4), drifting left and down (x 0 → 0.7) and tilting in x (0 → 0.9 rad). The loop sweeps huge across the screen and passes the lens.
    - It fades at 18.2–18.6.
11. **18.55–20.2 · Iris.**
    - 720 short radial fibres on a shallow cone face the camera, with a hot white centre and gold-to-deep ends; brightness falls off along each fibre (`1.1 → 0.7`).
    - Inner radius `0.03 → 0.04 → 0.09 → 0.16 → 0.32` and outer radius `0.05 → 0.09 → 0.19 → 0.45 → 0.95` (×0.86–1.10 per fibre) at τ 18.6/18.8/19.2/19.6/20.2. It tilts from 0.8 to 0.5 rad and rises from y 0.5 to 0.4.
12. **19.3–22.6 · Dashboard.** The dashboard card fades in and rises from 62 % of the viewport below to its resting place. It is tilted back 48° in X (perspective 1400u, origin at the top centre) and straightens to 0° on `0 → .45 → .85 → 1` at τ 19.3/20.2/21.4/22.6. The iris glows behind its top edge.

### Load intro (time-based, plays once)

| Time | What happens |
|---|---|
| 0.067–0.13 s | nav items fade in |
| 0.13 s | the hero eyebrow and H1 start the scramble |
| 0.83–1.13 s | the "GET STARTED" pill wipes open left → right (clip-path inset, ease-out cubic) |
| 0.97–1.3 s | the paragraph fades in |
| 1.17–1.3 s | "REQUEST DEMO" fades in |

The fibres grow at the same time as shown above.

## 5. Responsive

- **Desktop** (1440×900, and 16:9 1440×810): as described.
- **Portrait and narrow** (≤ 820px wide or aspect < 1):
  - `--u = 100vw/430`. Nav links hide; the logo and CTA stay.
  - Text blocks sit at the bottom (≈ 12 vh), full width with 22px gutters, and headings clamp.
  - Fans get 1.5× length and 0.85× spread. The fan origin moves to y 0.36. The beam and iris scale ×0.62–0.75 and stay in the upper half.
  - The dashboard becomes a single column with the sidebar and chips hidden, 2-column KPIs and opportunity tiles. It is pinned so its bottom stays on screen.
- **Tablet** (600–820px): the dashboard uses a 720u grid with 4 KPIs and 4 tiles.

## 6. Performance and accessibility

- WebGL2 with RGBA16F render targets when `EXT_color_buffer_float` is available, else RGBA8. DPR is capped at 1.6.
- One rAF loop does the scroll smoothing, scramble ticks, DOM transforms and render.
- `prefers-reduced-motion`: skip the intro (everything appears complete), no scroll smoothing, and scrambles finish at once.
- If WebGL2 is missing, the text and dashboard still work over the plain stage colour.