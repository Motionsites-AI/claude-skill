# Ember & Bun: Smash Burger Scroll Story — build prompt

> The files named `assets/…` are not included. Their descriptions say what each one shows: make your own for your business.

Build a dark, full-screen, three-section scroll story for a fictional smash-burger kitchen, **Ember & Bun**. A single burger is the hero of the whole page, and it is always one pre-rendered film drawn on a canvas.

- **On load:** the burger's ingredients float in a column, then drop one by one onto the bottom bun (clip A, played by time).
- **Scrolling down, the film is scrubbed by the scroll position:**
  - A squeeze bottle swoops in from the top and pipes house sauce while onion rings and pickles scatter.
  - The burger splits into floating layers, and four labels draw in with leader lines.
  - The layers close again as a thick cheese sauce pours over the burger from the top (clips B and C).
- **At the end:** the finished, dripping burger shrinks and flies onto the front-centre plinth of a six-burger line-up, which dissolves in around it. That burger **stays** on its plinth; the line-up's own burger at that spot is never shown.

Everything reverses when scrolling back up. The nav and the chat button stay fixed. The UI copy cross-fades over the film at the moments listed below. Plain HTML, CSS and JavaScript in one file, with no framework. Two small libraries load from unpkg: Lenis for smooth scrolling and mp4box.js for demuxing the clips.

---

## 1. Assets

| Role | File | Notes |
|---|---|---|
| Clip A, the drop (plays on load) | `assets/clip-1.mp4` | 1920×1080, 25 fps, 106 frames (4.24 s), H.264, one keyframe, no audio. Floating ingredient column (top bun, lettuce, onion rings, pickles, double smash patty with cheese) above a bottom bun on a near-black stage; they hover until ~1.2 s, then drop one by one and end as a stacked open burger (no top bun). |
| Clip B, sauce + explode (scroll) | `assets/clip-2.mp4` | Same format. Starts on clip A's last frame. A red squeeze bottle enters from the top edge and pipes sauce onto the burger while onion rings and crinkle pickles fly outwards; between 2.0 and 2.2 s it cross-dissolves into an exploded vertical stack (top bun, sauce disc, lettuce with onion, cheesy patties, pickles, bottom bun), which it holds to the end. |
| Clip C, close-up + pour (scroll) | `assets/clip-3.mp4` | Same format. Starts on the exploded stack; the layers collapse into a finished double-smash burger (frames ~18–27), then a thick orange cheese sauce pours from the top edge and runs down the burger. **Only 0 → 3.3 s is ever shown.** After 3.3 s the model fades the sauce away again, so that tail is never used. |
| Start still (shown until clip A has frames) | `assets/still-1.webp` | 16:9 still of the floating ingredient column (clip A's first state). Loaded with `crossOrigin = "anonymous"`. |
| Line-up plate (section 3) | `assets/still-2.webp` | 16:9, no text: six different gourmet burgers on dark stone plinths of staggered heights against a near-black wall (left to right: classic cheeseburger, bacon, mushroom-truffle, crispy chicken, jalapeño fire, garden). Used as an `<img id="plate">`. |
| Lenis 1.1.13 | `https://unpkg.com/lenis@1.1.13/dist/lenis.min.js` | Smooth wheel scrolling. Version 1.1.13 ignores `autoRaf`, so call `lenis.raf(now)` yourself every frame. |
| mp4box.js 0.5.2 | `https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js` | Loaded inside the decoding Web Worker with `importScripts`. |

Fetch all three clips with `fetch(url)`.

## 2. Fonts

| Family | Use | Source |
|---|---|---|
| **Castoro** 400 regular + 400 italic | Wordmark, logo, every headline, body copy, the italic "The house menu." | Google Fonts, `https://fonts.googleapis.com/css2?family=Castoro:ital@0;1&display=block`. Self-host the latin woff2 files. |
| **Jost** variable (400–700, used at 600) | Eyebrows, nav links, pill buttons, layer labels, line-up tags | Google Fonts, `https://fonts.googleapis.com/css2?family=Jost:wght@400..700&display=block`. Self-host the latin woff2. |

Use `font-display: block`. Headlines get a hairline `-webkit-text-stroke: .2px currentColor` to match the slightly heavier caps of the design. Body text is `-webkit-font-smoothing: antialiased`.

## 3. Colour tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#110E09` | Page background. This is the clips' own stage colour (measured rgb 17,14,9), so the video edges vanish into the page. |
| `--ink` | `#F6EEDC` | All text, burger icon lines, leader lines, tick lines, the arrows, inactive slider dashes |
| `--mus` (mustard) | `#E3B23C` | Eyebrows, flame accents in the logo, outlined pill borders and text, filled "See the menu" button, chat button, active dash |
| Dark text on mustard | `#17130F` | Text and icon on the filled button and on the chat button |
| Body copy | `rgba(246,238,220,.86)` | The section-1 paragraph |

## 4. Scaling system

- **Desktop (width > 820 px):** design everything in a **1440 × 810 frame centred in the window**.
  - One unit `--u` = `min(innerWidth / 1440, innerHeight / 810)` px. Every desktop size below is a number of `--u`, written as `calc(N * var(--u))`.
  - Content positions are offsets from the window centre, so on a taller window (e.g. 1440 × 900) the whole frame simply sits centred with extra stage above and below.
  - Below, "design (x, y)" means a point in the 1440 × 810 frame; on screen it is `(W/2 + (x − 720)·u, H/2 + (y − 405)·u)`.
- **Phones and narrow portrait (width ≤ 820 px):** `--u = 1px` and a separate layout (section 9).

## 5. Page structure

- **Scroll length.** `#story` is a tall section: its height is `H + 6·H` on desktop and `H + 5.2·H` on phones (H = stage height). Inside it, `#stage` is `position: sticky; top: 0; height: 100svh; overflow: hidden`.
- **Scroll progress.** `s = clamp(scrollY / (6·H))` (5.2·H on phones), from 0 at the top to 1 at the end. Every effect on the page is a function of `s` (or of time, for the intro), so everything reverses on scroll-up.
- **Stage layers, back to front:**
  1. `<img id="plate">` (line-up), absolutely positioned, opacity 0 at first.
  2. `<canvas id="cv">`, full stage, device-pixel-ratio up to 2. All film frames are drawn here.
  3. Three UI layers `.ui` (inset 0, `pointer-events: none`; links and buttons inside get `pointer-events: auto`): `#u1` section 1 copy, `#u2` section 2 copy + labels + arrows, `#u3` section 3 copy + tags.
  4. `#dash`, the three slider dashes.
- **Fixed elements:** the nav `#nav` (z-index 20) and the chat button `#chat` (z-index 21) are `position: fixed` and never move or fade.
- **Smooth scrolling:** Lenis with `duration: 1.35`, easing `t => min(1, 1.001 − 2^(−10t))`, `smoothWheel: true`, driven from the page's own requestAnimationFrame loop.

## 6. Nav (fixed, transparent, over the stage)

A 64u-tall flex row, padding 0 28u, items centred vertically, no background.

| Element | Spec |
|---|---|
| Menu icon | Button 30 × 20u, three 2 px bars in `--ink` (radius 1 px), spaced between. |
| Small wordmark | "EMBER & BUN", Castoro 400, 25u, tracking .01em, 30u left of the icon. A mustard flame sits above the "&" (see the flame below). |
| Centred logo | "EMBER & BUN", Castoro 400, 42.5u, tracking .02em, line-height 1, text stroke .2 px, absolutely centred at x = 50 %, top 37u (translate −50 %, −50 %). Two mustard flames: one above the second "E" (offset left .12em), one above the "&" (offset left .05em). |
| Flame | Inline SVG, viewBox 0 0 12 16, path `M6 0c1 3 5 5 5 9.5A5 5 0 0 1 1 9.5C1 7 3 6 3 3.5 4.5 5 4.8 6 5 7 6 5 6.5 3 6 0z` filled `--mus`. It is .32em wide and .42em tall, absolutely positioned at top −.36em over its letter. |
| Links | Pushed right (margin-left auto): "BURGERS", "SIDES", "DRINKS", in Jost 600, 13.5u, tracking .14em, gap 35u. |
| Order pill | "ORDER NOW", 28u after the links. Height 40u, padding 0 20u, Jost 600 13u, tracking .14em, 1.5 px `--mus` border, mustard text, fully rounded. |
| Search icon | 26 × 26u outline SVG (circle r 7 at 10.5,10.5 plus a line from 16,16 to 22,22, stroke 1.8), in `--ink`, 24u left margin. |

All links point to "/" and do nothing on click (preventDefault).

**Chat button.** A fixed 72u circle in `--mus`, right 26u, bottom `calc(50vh − 392u)` (13u above the bottom of the design frame). It holds a speech-bubble outline icon (path `M4 5.5h16v10.5H10l-4.5 3.5V16H4z`, stroke 1.9, `#17130F`) at 44 % of the button size.

## 7. Section copy, desktop positions

Shared type classes:

| Class | Spec |
|---|---|
| Eyebrow `.eb` | Jost 600, 17.5u, tracking .16em, line-height 1, mustard, uppercase |
| Headline `.h` | Castoro 400, uppercase, 55u, line-height 1.02, tracking −.008em, stroke .2 px |
| Body `.p` | Castoro 400, 25.5u, line-height 1.36, `rgba(246,238,220,.86)` |
| Pill button `.btn` | Height 54u, padding 0 26u, Jost 600 15.5u, tracking .14em, gap 14u to a 22 × 12u arrow SVG (`M0 6h20M15 1l5 5-5 5`, stroke 1.6, currentColor). 1.5 px mustard border, fully rounded. |

**Section 1, left block** (`#s1a`, top-left corner at design (74, 218)):
- **Eyebrow:** "SECTION 1 — THE BURGER".
- **Headline:** h1, 26u below the eyebrow, 52.5u, line-height 1.067, three lines: "Burgers," / "stacked one" / "layer at a time." (shown uppercase).
- **Button:** 22u below the headline, "ORDER NOW →" outlined, padding 0 30u 0 29u, arrow gap 22u (about 228u wide).

**Section 1, right block** (`#s1b`, top-left at design (988, 255)):
- **Headline:** h2 at 52.5u, line-height 1.067, tracking **.088em** (the right headline is spaced wider than the left), two lines: "Smashed" / "to order.".
- **Body:** 20u below, 380u wide, four lines: "Fresh beef, real ingredients," / "thoughtfully layered and" / "smash-seared for maximum" / "flavour in every bite.".

**Section 2 title** (`#s2t`, centred horizontally, top at design y 58):
- **Eyebrow:** "SECTION 2 — THE BUILD", centred.
- **Headline:** 29u below the eyebrow, 55u, tracking .04em: "Flavour in every layer.".

**Section 2 layer labels.** Four `.lab` rows: a 1.5 px `--ink` leader line, then 12u gap, then the word in Jost 600 18.5u, tracking .15em.
- Each leader line starts at the design x listed below and ends at design x 960 (W/2 + 240u). The words therefore all begin at design x 972.
- Each row is vertically centred on the design y listed:

| Label | Line start, design x | Centre, design y |
|---|---|---|
| BRIOCHE | 874 | 239 |
| HOUSE SAUCE | 866 | 335 |
| DOUBLE SMASH | 898 | 531 |
| PICKLES | 866 | 623 |

**Section 2 arrows.** Two 20 × 40u chevron buttons (`M24 2L3 22l21 20` left, `M2 2l21 20L2 42` right, viewBox 0 0 26 44, stroke 2, `--ink`). They sit 28u from the left and right edges, vertically centred 47u below the window centre. "Next" smooth-scrolls (1.2 s) to the start of the hold (s = .40); "Previous" scrolls to s = .30.

**Slider dashes.** Three 44u × 2.5 px bars, gap 16u, centred horizontally, top at design y 793. Inactive bars are `--ink` at 85 % opacity; the active one is mustard (background transition .4 s). Dash 1 is active while s < .08, dash 2 after that.

**Section 3 block** (`#s3t`, top-left at design (76, 84)):
- **Headline:** 55u, tracking .045em, two lines: "A burger for" / "every craving.".
- **Italic line:** "The house menu." in Castoro italic 31u, line-height 1.2, margin-top −4u.
- **Button:** 24u below, the **filled** mustard pill "SEE THE MENU →", height 55u, padding 0 34u, text `#17130F`.

**Section 3 tags.** Six `.tag` columns, each a word (Jost 600 17u, tracking .15em, with a matching text-indent so it centres optically) above a 1.5 × 20u `--ink` tick line (8u gap).
- Each word is centred horizontally over its burger, at a fraction of the plate's width (x) and height (y, the word's centre):

| Tag | x | y |
|---|---|---|
| CLASSIC | .0993 | .479 |
| BACON | .268 | .421 |
| TRUFFLE | .4174 | .495 |
| CHICKEN | .568 | .321 |
| FIRE | .720 | .509 |
| GARDEN | .8917 | .396 |

## 8. The film: decoding, placement and drawing

**Decoding.** The clips have a single keyframe, so seeking a `<video>` backwards is far too slow for scrubbing. Instead, every frame is cached up front:
- A Web Worker (created from a Blob) imports mp4box.js, fetches the whole MP4, and demuxes every sample. It builds the decoder `description` from the track's `avcC` box (written with a big-endian DataStream, skipping the 8-byte box header).
- It configures a `VideoDecoder` with the track's codec and coded size and decodes all samples.
- For each output frame: frame index = `round(timestamp_µs / 1e6 × 25)`. Draw it into a 1600 × 900 OffscreenCanvas, close the frame, convert it to a JPEG blob at quality .9, and post `{key, i, blob}` back.
- The page keeps the blobs per clip. For drawing it converts them with `createImageBitmap` into a 60-entry LRU cache, prefetching 3 frames behind and 8 ahead of the current frame in the scroll direction.
- When a frame isn't decoded yet, draw the last decoded frame before it (never a blank). Between frame `i` and `i+1`, draw frame `i` and then frame `i+1` on top with alpha equal to the fractional part, for smooth sub-frame scrubbing.

**Load sequence.**
1. Set the plate src. Load the start still (shown on the canvas until clip A has frames).
2. Wait for `document.fonts.ready`. Then reveal the section 1 elements marked `.reveal` (eyebrow, h1, left button, right h2, paragraph), each with a Web Animation from opacity 0, translateY(16px) to opacity 1, none:
   - duration 1000 ms, easing `cubic-bezier(.2,.7,.2,1)`, fill forwards;
   - delays 150, 230, 310, 390, 470 ms (150 + 80·i);
   - failsafe: force opacity 1 after 2.6 s.
3. Decode clip A fully (106 frames; give up after 15 s), then start the intro clock. Then decode clips B and C in the background.
4. **Intro:** clip A plays by time, t = seconds since the intro started, for 4.2 s. It then holds its last frame (4.24 s). As soon as the user scrolls (s > 0), the intro is considered done and the film continues from clip B, whose first frame is clip A's last.

**Scroll timeline (s = scroll progress):**

| s range | Film |
|---|---|
| 0 | Clip A (intro, by time; then its last frame) |
| 0 → .30 | Clip B, 0 → 2.0 s, linear (bottle enters and pipes; rings and pickles scatter) |
| .30 → .40 | Clip B, 2.0 → 4.2 s with ease-out cubic `1 − (1−u)³`. This is fastest right at the start, so the 2.0–2.2 s cross-dissolve into the exploded stack flashes by. |
| .40 → .55 | Hold on clip B at 4.2 s (exploded stack with labels) |
| .55 → .75 | Clip C, 0 → 3.3 s, linear (collapse, then the cheese pour) |
| .75 → 1 | Clip C held at 3.3 s (the dripping burger), which flies to the plinth |

**Placement of the 16:9 film on desktop.** `k2 = easeInOutCubic(seg(s, .02, .14))` blends from the section 1 framing (k2 = 0) to the section 2 framing (k2 = 1):
- frame width `fw = lerp(1394, 1477, k2)·u`
- frame top `y = H/2 + lerp(−431, −374, k2)·u`
- frame left `x = W/2 + lerp(4, −16, k2)·u − lerp(.492, .48, k2)·fw`

Section 1 places the compact stacked burger (base bun about 290u wide) centred between the two text columns. Section 2 sets the exploded stack 585u tall from design y 176, centred on design x 704. The labels sit to its right.

`easeInOutCubic(t) = t < .5 ? 4t³ : 1 − (−2t + 2)³ / 2`; `seg(v, a, b) = clamp((v − a) / (b − a), 0, 1)`; `smoothstep(t) = t²(3 − 2t)`.

**Drawing each frame (canvas).**
1. Fill the canvas with `#110E09`.
2. Draw the frame (and the next frame blended on top) at the placement rectangle.
3. **Top stretch.** While the frame top is below the page top, stretch the frame's top 2 source rows (2/900 of the source height) up into the gap: from y 0 down to the frame top, the same width and x as the frame. The sauce bottle and the pour stream then run straight off the top of the page as in the reel. Where the top row is plain stage, this only extends the stage colour. Do the same for the blended next frame.
4. **Seam dissolve.** Each clip's first frame differs slightly from the previous clip's last frame (the burger sits a few pixels off). For the first 0.5 s of clip B, draw clip A's last frame (4.24 s) on top with alpha `1 − smoothstep(t / .5)`. Likewise for the first 0.5 s of clip C, draw clip B's 4.2 s frame on top. Include it in the top stretch too. The hand-over from one clip to the next is then invisible.
5. **Side and bottom feather.** Hide the frame's left, right and bottom edges against the page with linear gradients from `#110E09` (opaque at the frame edge) to transparent, over `max(40, 4 % of the frame width)` px. Fill everything outside those three edges solid `#110E09`. The top edge is not feathered.

**Landing on the line-up (s .75 → .85).**
- `land = easeInOutCubic(seg(s, .75, .85))`.
- The burger's centre in the clip is at (.493, .53) of the frame.
- The target is the TRUFFLE plinth of the plate, at x = .4155 of the plate width. Scale `k = (.151·plateWidth) / (.346·frameWidth)`, so the burger (.346 of the frame wide, drips included) becomes .151 of the plate wide, slightly wider than the plate's own burger there so it fully covers it.
- The target centre y = plate top + .808·plateHeight − (.833 − .53)·frameHeight·k, which puts the bottom bun (.833 of the frame height) on the plinth top.
- Interpolate the centre and the scale (`lerp(1, k, land)`) with `land`.
- While landing, cut the burger out of its stage with `destination-in` and a soft elliptical radial mask:
  - centred on the burger, radius .2 × frame width horizontally and .36 × frame height vertically;
  - opaque to 80 %, transparent at 100 %;
  - the radius shrinks from 3× to 1× as `mask = clamp(land × 3)` goes 0 → 1.
  - No feather and no top stretch are drawn in this mode.
- The burger stays drawn on top of the plate for the rest of the page. It is never replaced by the plate's own burger.

**Plate placement.** On desktop the plate fills the 1440 × 810 design frame (width 1440u, top H/2 − 405u, centred). Its opacity is `smoothstep(seg(s, .765, .845))`.

## 9. UI timing over the scroll

| Element | Behaviour |
|---|---|
| Section 1 blocks | Opacity `1 − smoothstep(seg(s, .02, .085))`, drifting up `seg(s, 0, .1)·60u` |
| Section 2 title | In: opacity `smoothstep(seg(s, .06, .12))`, rising from +26u with ease-out over s .06 → .13. Out (scrolls away during the pour): opacity × `1 − smoothstep(seg(s, .60, .72))`, moving up `easeInOutCubic(seg(s, .60, .72))·0.28·H`. |
| Labels (i = 0..3) | In: `smoothstep(seg(s, .36 + .012i, .40 + .012i))`. The leader line also grows from 20 % to 100 % of its length with ease-out cubic. Out: `1 − smoothstep(seg(s, .555, .585))`, as the layers close. |
| Arrows | `smoothstep(seg(s, .10, .14)) × (1 − smoothstep(seg(s, .58, .66)))` |
| Dashes | Active dash 1 → 2 at s .08; the whole row fades `1 − smoothstep(seg(s, .68, .76))` |
| Section 3 copy | Opacity `smoothstep(seg(s, .80, .88))`, rising from +30u with ease-out cubic |
| Tags (i = 0..5) | `smoothstep(seg(s, .83 + .01i, .89 + .01i))`, each rising from +10 px with ease-out cubic |

Every element with opacity 0 also gets `visibility: hidden`.

## 10. Phones and narrow portrait (width ≤ 820 px)

- **Nav:** 64 px tall, padding 0 18 px. Only the menu icon (24 × 16), the centred logo and the pill show. The logo is at left 47 %, top 32 px, `clamp(19px, 5.2vw, 26px)`. The pill is pushed right: 30 px tall, padding 0 11 px, 9.5 px, tracking .12em. The small wordmark, the links and the search icon are hidden.
- **Type:** all headlines `clamp(29px, 6.4vw, 50px)`, line-height 1.06, normal tracking; eyebrows 11 px; body `clamp(15px, 2.3vw, 19px)`, line-height 1.4; buttons 40 px tall, padding 0 18 px, 11.5 px.
- **Section 1:**
  - The left block sits at left 22 px, top 84 px, without its button.
  - The right block's headline is hidden. Its paragraph (max 330 px wide) and an outlined "ORDER NOW" pill (16 px below) sit at left 22 px, 70 px above the bottom.
- **Section 2:**
  - The title is centred at top 84 px, headline `clamp(22px, 5.6vw, 42px)`.
  - The arrows are hidden.
  - Labels are 10.5 px with a 7 px gap, positioned from the film frame. Each line starts 7 px right of the frame point (.612, .232), (.595, .357), (.617, .598), (.598, .710) and runs to x = .655·W.
- **Film frame:** width 2.2·W. Its centre goes from (.5W, .5H) in section 1 to (.385W, .53H) in section 2, with the frame's left at centre − .485·width.
- **Section 3:**
  - The copy sits at left 22 px, top 84 px (italic line 19 px, button 14 px below).
  - The plate is 1.04·W wide, centred horizontally, and vertically centred in the space between the copy's bottom + 24 px and H − 70 px.
  - Tags are 9.5 px with 8 px ticks.
- **Dashes and chat:** dashes are 28 px wide, 22 px from the bottom. The chat button is 52 px, 16 px from the right and bottom.
- **Scroll:** the story is 5.2·H long.

## 11. Reduced motion

With `prefers-reduced-motion: reduce`, the section 1 copy appears at full opacity with no entrance animation, and the intro clip is skipped to its last frame. Everything else still follows the scroll position. It moves only as the user scrolls and has no autonomous motion.

## 12. Acceptance checklist

- **Load:** on a 1440 × 810 window the nav, section 1 copy and the falling ingredients appear. The ingredients land as a stacked burger between the two text columns within about 4 s.
- **Section 2:** scrolling brings in the sauce bottle from the very top edge of the page (no empty band above it). Section 1's copy dissolves upward and "FLAVOUR IN EVERY LAYER." fades in. The burger opens into six floating layers and the four labels draw their lines in, top to bottom.
- **Close-up:** further scrolling closes the layers, and the cheese sauce pours from the top edge of the page while the section 2 title slides up and out. The film stops on the dripping burger and never un-pours.
- **Landing:** the burger shrinks onto the front TRUFFLE plinth while the line-up dissolves in. "A BURGER FOR EVERY CRAVING." and the six tags fade in. The landed burger stays on the plinth to the very end.
- **Scroll up** reverses every step. No frame is ever blank, and the film edges never show against the page.
- **Small screens:** at 768 × 1024 and 390 × 844 nothing is cut off or overlaps the nav, and the labels fit on screen.