# Vintra: a vineyard operations dashboard over a living aerial map

Build a single-page, full-screen vineyard operations dashboard called **Vintra**. An aerial photo of an autumn vineyard covers the whole viewport like a live map. Dark, warm, frosted-glass cards float over it: Harvest Overview, a work order, Recent Messages, Varietals and Barrel Orders. A vertical icon rail sits on the right, and clickable block markers are pinned to the map. Clicking the "Ready" block opens a detail card. Its "Start picking" button sets off a chain of live updates across every card. No page scroll on desktop. The copy, numbers and names are fictional.

The page is one HTML file with inline CSS and plain JavaScript. It uses no libraries and no build step, and the only animation API it uses is the Web Animations API (`element.animate`).

---

## 1. Assets

| Use | Source URL | Placement |
|---|---|---|
| Map plate (aerial autumn vineyard, 2688×1520) | `https://motionsites-ai.github.io/vineyard-dashboard/assets/vineyard.webp` | `<img class="plate">` filling the "world" box (see §4), `object-fit:cover`. Alt: "Aerial view of autumn vineyard rows". |
| Background loop (1920×1080, 25 fps, 5.2 s, no audio; same framing as the plate) | `https://motionsites-ai.github.io/vineyard-dashboard/assets/vineyard-loop.mp4` | Two `<video class="bgv" muted playsinline preload="auto" aria-hidden="true">` elements (#bgA, #bgB) on this same URL, stacked directly over the plate inside the world box, `object-fit:cover`, opacity 0 until playing (see §6b). Motion: thick white mist streams left→right across the valley and over the Block 07 field, wind ripples through the vine rows, tree crowns sway; it starts and ends on the plate still. |
| Block 07 grape photo (1168×880; dark pinot noir cluster hanging among red-orange autumn leaves, warm backlight) | `https://motionsites-ai.github.io/vineyard-dashboard/assets/grapes.webp` | CSS background of the detail card's photo area: `50% 40% / cover`. |

The plate shows rolling hills of vine rows in red, orange and amber, with a misty dirt track winding through them and autumn trees in yellow and green. In the centre, slightly right of centre, is one large, bright golden-yellow, leaf-shaped field: Block 07.

## 2. Font

- **Inter** is the only family, as a variable font with weights 100–900, latin subset, WOFF2, from Google Fonts' static file `https://fonts.gstatic.com/s/inter/v21/…` (the standalone embeds it as base64).
- Declare it as `@font-face{font-family:"Inter";font-weight:100 900;font-display:swap}`. The body stack is `"Inter",system-ui,sans-serif` with `-webkit-font-smoothing:antialiased`.
- Weights used are 400 (body), 500 (titles, numbers, names) and 600 (chips, avatar initials, the primary button).
- Numbers use `font-variant-numeric:tabular-nums`. Titles use letter-spacing `-.01em` and the logo uses `-.02em`.

## 3. Head and tokens

- Head tags: `<html lang="en">`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`, title "Vintra — Vineyard Operations".
- CSS variables:

| Token | Value |
|---|---|
| `--card` | `rgba(31,20,10,.80)` (card glass) |
| `--tile` | `rgba(255,232,200,.045)` (inner tiles) |
| `--line` | `rgba(255,226,190,.10)` (1px borders) |
| `--line2` | `rgba(255,226,190,.16)` |
| `--text` | `#f6ead8` |
| `--muted` | `#a8937a` |
| `--accent` | `#f2b25c` (amber) |
| `--accent-d` | `#c8873a` |
| `--ink` | `#2b1a06` (text on amber) |
| `--ease` | `cubic-bezier(.22,1,.36,1)` (used for every eased motion) |

- `html,body`: background `#1a0f06`, `overflow:hidden` and full height on desktop.
- Base resets: `*{box-sizing:border-box;margin:0;padding:0}`, and buttons inherit font and colour with no background or border. SVGs are `display:block`.

## 4. Scaling system

- **The unit.** Everything is drawn on a 1440×900 design canvas. One unit is `--u: min(calc(100vw/1440), calc(100vh/900))`, and every size below written as "N u" means `calc(var(--u)*N)`.
- **Minimum font sizes.** Small text has a floor: `max(11px, …)` for captions, `max(12px, …)` for names and buttons, `max(13–14px, …)` for titles.
- **Map layer.** `.map` is `position:fixed; inset:0; overflow:hidden; container-type:size`.
- **The world box.** Inside the map is `.world`: `position:absolute; left:50%; top:50%; width:max(100cqw, calc(100cqh*2688/1520)); aspect-ratio:2688/1520; transform:translate(-50%,-50%)`. It is a "cover" box for the plate. Markers and the field SVG are placed in percentages of this box, so they stay locked to the photo at any viewport size.
- **Vignette.** Over the plate (but under the markers) sits `radial-gradient(120% 90% at 60% 45%, transparent 55%, rgba(20,10,3,.38) 100%)`.

## 5. Layout (desktop, 1440×900 canvas)

### Shared glass card (`.card`)

- Box: `position:absolute`, background `--card`, 1px `--line` border, radius 20u.
- Glass: `backdrop-filter:blur(18px) saturate(1.15)`.
- Shadow: `0 18u 40u rgba(12,6,1,.35)`.

Card title (`.ttl`) is 21u/500. Subtitle (`.sub`) is 13u, `--muted`, 3u margin-top.

### Small shared pieces

| Piece | Size and shape | Fill and text |
|---|---|---|
| Icon button `.ibtn` | 38u square, radius 11u | `rgba(255,232,200,.06)` with 1px `--line` border, 17u icon; hover `.12` |
| Chip `.chip` | 20u tall, 8u side padding, radius 10u | `--accent` fill, `--ink` text, 11.5u/600 |
| Info dot `.info` | 18u circle | `rgba(255,232,200,.13)`, letter "i" at 11u/600 |

### Top bar

**Brand group.** Positioned at top 20u, left `calc(50% − 303u)`, with a 27u gap between its two parts.
- **Logo.** The amber square mark is 38u with radius 10u and gradient `linear-gradient(160deg,#f7c06d,#e9a043)`, plus `inset 0 1px 0 rgba(255,255,255,.35)`.
- **Grape icon.** A 24u icon in `#2b1a06` sits inside the mark. It is six circles of r 2.15 at (7.6,10), (12,10), (16.4,10), (9.8,14), (14.2,14) and (12,18) in a 24 viewBox. Above them are a stem line from (12,7.6) to (12,4.2) and a small leaf path `M12.4 5c1.4-1.8 3.5-2.2 5.4-1.2-1.3 1.7-3.4 2.2-5.4 1.2Z`.
- **Wordmark.** "Vintra" at 31u/500, gap 10u from the mark.
- **Search pill.**
  - Shape: 419u × 46u, radius 23u, 19u side padding.
  - Fill: `rgba(31,20,10,.80)` with a 1px `--line` border and `blur(14px)`.
  - Contents: a 19u magnifier icon (circle r 6.5 plus a handle), then an input with placeholder "Search blocks, varietals, crews..." at 15u, `rgba(246,234,216,.78)`.

**User group.** Positioned at top 15u, right 23u, with an 18u gap.
- **Bell.** A 50u round button in the same glass as the search pill, with a 21u bell icon. An 8u orange dot (`#ff9a3d`, ring `0 0 0 2px rgba(31,20,10,.9)`) sits at top 13u, right 14u.
- **Profile pill.** 54u tall, radius 27u, padding `0 36u 0 17u`.
  - Avatar: a 40u circle with gradient `#f8c574 → #e9a043`, initials "LM" at 14.5u/600 in `--ink`.
  - Text: "Lena M." at 15.5u/500 over "Vineyard manager" at 13.5u, 72% opacity.

### Right icon rail (`.rail`)

- **Container.**
  - Placement: top 106u, right 15u.
  - Shape: 63u wide, 7u padding, radius 31u.
  - Glass: `rgba(31,20,10,.82)` with a `--line` border and `blur(14px)`.
  - `overflow:hidden; z-index:6`.
- **Rows.** Six rows, each 51u tall, radius 20u, 13u left padding, with a 22u stroke icon (1.7 stroke) and a hidden label at 14.5u. In order:

| # | Label | Icon |
|---|---|---|
| 1 | Overview | 2×2 rounded squares |
| 2 | Blocks | folded map |
| 3 | Harvest | bell, plus a 7u orange `#ff9a3d` badge at left 29u, top 13u |
| 4 | Crews | two people |
| 5 | Messages | speech bubble |
| 6 | Orders | 4 vertical bars |

- **Active pill `.act`.** An absolute, full-width, 51u, radius 20u amber block behind the active row. It moves with `transform:translateY(row.offsetTop)` over `.3s var(--ease)`. The active row's icon turns `--ink`. Overview is active by default.
- **Hover pill `.hi`.** The same shape in `rgba(255,232,200,.10)`, opacity 0 until hovered. It follows the hovered row with `translateY` over `.14s var(--ease)`.

### Layer chips

- **Group.** A column at right 77u, top 456u, gap 11u, left-aligned.
- **Chip `.lchip`.**
  - Shape: 37u tall, padding `0 17u 0 14u`, radius 19u.
  - Glass: `rgba(31,20,10,.84)` with `blur(12px)`.
  - Contents: an 18u "stacked layers" icon (a diamond plus a chevron under it), then the label at 15u/500. The two chips are **Brix** and **Canopy**.
  - Active `.on` state: amber background, `--ink` text.

### Map markers (inside `.world`, positioned by percentage)

Each marker is a zero-size anchor with three parts:

| Part | Geometry | Style |
|---|---|---|
| Dot | 15u circle centred on the anchor | white; shadow `0 0 0 3u rgba(31,20,10,.35), 0 2u 8u rgba(0,0,0,.35)` |
| Stem | 1.2u × 14u, rising from 7u above the anchor | `rgba(255,236,210,.55)` |
| Pill button | 33u tall, bottom 21u, centred with `translateX(-50%)`, padding `0 15u 0 13u`, radius 17u | `rgba(31,20,10,.82)`, `blur(10px)`, 15u/500, an 8u white dot, then "Block NN" and a muted " · Ripening"; hover `rgba(45,29,14,.9)` with border `--line2` |

The three markers:
- Block 03 · Ripening at left 46.4%, top 26.4%.
- Block 05 · Ripening at left 78.3%, top 26.7%.
- **Block 07 · Ready** at left 63.3%, top 48.1%. It has class `ready` and id `b07`:
  - The pill dot and the "· Ready" text are amber.
  - Its own dot is amber with a ring `0 0 0 3u rgba(255,231,191,.9), 0 0 14u rgba(242,178,92,.7)`.
  - The stem is `rgba(255,231,191,.8)`.
  - A ping ring (`::after`, inset −9u, 1px `rgba(242,178,92,.55)` border) loops forever. The `ping` animation runs 2.4s with `--ease`, scaling from .4 at opacity .9 to 1.6 at opacity 0.

### Block 07 field outline (SVG inside `.world`)

- **SVG box.** viewBox `0 0 2575 1456`, `preserveAspectRatio="none"`, covering the world box.
- **Shape.** One closed Catmull-Rom spline (converted to cubic Béziers with tension 1/6) through these plate points:
  `[1180,765],[1270,685],[1420,635],[1570,605],[1720,580],[1870,542],[1970,525],[2070,540],[2140,575],[2145,610],[2100,660],[2020,720],[1920,765],[1820,795],[1720,820],[1620,855],[1540,895],[1490,910],[1420,890],[1320,840],[1230,800]`.
- **Rendering.** The shape is drawn twice:
  - `.field-fill`: amber, opacity 0. It rises to .34 when the Harvest layer is on, over a .6s transition.
  - `.field-line`: no fill, stroke `#ffe7bf`, width 3.2, round joins, opacity .9, `pathLength="1"`.
- **Ripe glows.** Two soft amber "ripe zone" ellipses, blurred by a feGaussianBlur filter with stdDeviation 40:
  - one at cx 640, cy 330, rx 260, ry 120;
  - one at cx 1900, cy 1130, rx 280, ry 110.

  Both are opacity 0, rising to .38 under the Harvest layer.

### Harvest Overview card (`#ov`)

**Card box.** Left 27u, top 86u, 470×352u, padding 12u 16u.

**Header.** "Harvest Overview" with an expand icon button (diagonal arrows) on the right, padded 7u on each side.

**Grid.** A 2×2 grid of tiles: columns 1fr 1fr, rows 139u and 132u, gap 11u (rows) × 13u (columns), margin-top 6u.

**Tile shell.** Radius 14u, `--tile` fill, 1px `rgba(255,226,190,.07)` border, padding 10u 14u, overflow hidden.
- Label row: the label at 13.5u, 78% opacity, with an info dot on the right.
- Value row: margin-top 1u, with the number at 26u/500 (line-height 1.15) on the left and a chip on the right. The unit is a `<small>` at 18u/400 with a 3u left margin.

**Tile 1, "Tonnes picked".**
- Value "48.6" with unit "t", chip "On track".
- Area sparkline:
  - Box: absolute, left/right 14u, bottom 10u, 58u tall.
  - Drawing: viewBox 182×58, `preserveAspectRatio="none"`. Path `M0 50 C10 47 16 44 24 44 C32 44 36 40 44 37 C52 34 56 38 64 35 C72 32 76 27 86 25 C96 23 100 27 108 24 C116 21 122 16 132 13 C142 10 150 14 160 8 L182 2`.
  - Paint: the line is stroked `#f6c47a` at 1.6. The area under it is filled with a vertical gradient from `#e8a54e` at .9 to `#8a5a24` at .35.
  - Reveal: the whole thing is clipped by a rect whose width animates. It is 150 at rest, so the tail stays hidden until picking starts.

**Tile 2, "Pickers out".**
- Value "14", chip "Active".
- Dashed max line: left/right 14u, top 80u, 1px dashed `rgba(246,234,216,.35)`. On its left end sits the chip "Max 20": `#f6ead8` background, 17u tall, 10.5u text.
- Lollipop chart:
  - Box: 46u tall, bottom 8u, viewBox 182×46.
  - Sticks: 11 of them at x = 6 + i·17, with relative heights .25 .34 .42 .5 .56 .63 .7 .78 .86 .95 1 (y = 46 − h·40). Each is a line in `rgba(246,234,216,.55)` at 1.4 width with a r 3.2 `#f6c47a` dot on top.
  - The 11th stick is hidden (opacity 0) until picking starts.

**Tile 3, "Picked today".**
- Value "3,920" with unit "kg", chip "Rising".
- Dashed sparkline:
  - Box: 44u tall, viewBox 182×44.
  - Line: `M0 40 L22 36 L44 33 L66 30 L88 27 L110 24 L132 20 L154 15 L176 8`, dashed 3 3, `#f6c47a` at 1.4.
  - Area: a gradient fill from .75 to .2 opacity.
  - Dots: r 2.6 at x = 0, 44, 88, 132 and 154, plus r 2.8 at x = 176.
  - Reveal: clipped by a rect whose width is 160 at rest.

**Tile 4, "Grade A fruit".**
- Semicircle tick gauge:
  - Box: left/right 14u, bottom 6u, 86u tall, viewBox 182×86.
  - Ticks: 34 radial lines from r 60 to r 76 around the centre (91,82), spread across 180°, 4.2 stroke width, round caps.
  - Colour: the first `v/100·34` ticks are on. Tick i is `hsl(30 + i/34·8, 78%, 52 + i/34·16 %)`; the rest are `rgba(246,234,216,.16)`.
- Value "88%" at 25u/500, centred, 14u from the bottom.

### Work order card (`#wo`)

- **Card box.** Left 27u, top 450u, 470×150u, padding 17u 24u.
- **Top row, left.** "Work order WO-0837" (13.5u, 78%) over "Block 07 · Picking · Crew 3" (17.5u/500).
- **Top row, right.**
  - A 34u "TB" avatar.
  - "Field lead" (12.5u) over "Theo B." (13.5u/500).
  - A 34u "i" icon button, 16u to the left of it.
- **Progress row.** Margin-top 21u, 12.5u text: "Progress 25%" on the left and "1 of 4" on the right.
- **Segments.** 4 segments, gap 7u, each 27u tall with radius 6u and track `rgba(255,232,200,.10)`. The fill is `linear-gradient(180deg,#f7c06d,#eba24a)`, and only the first segment is filled.

### Recent Messages card (`#msgs`)

- **Card box.** Left 27u, top 612u, 470×252u, padding 17u 24u, overflow hidden.
- **Header.** "Recent Messages" with "View all" (13u) on the right.
- **List.** Margin-top 6u. Each row is 63u tall with a 1px `rgba(255,226,190,.08)` bottom divider (none on the last row) and contains:
  - a 42u avatar;
  - the name at 14.5u/500 over the message at 13u, 80% opacity, ellipsis on one line;
  - the time on the right at 12.5u muted, top-aligned with a 12u offset.
- **Rows.**

| Avatar | Name | Message | Time |
|---|---|---|---|
| TB | Theo B. | Block 07 ready for picking at first light. | 16m ago |
| RM | Ruby M. | Crew 2 finishing Block 05, moving next. | 42m ago |
| CJ | Carter J. | Brix at 24.1 on Block 03. Looking good. | 1h ago |

### Varietals card (`#var`)

- **Card box.** Left 512u, bottom 36u, 340×278u, padding 17u 23u.
- **Heading.** "Varietals" with the subtitle "Planted area by varietal".
- **Body row.** Gap 14u, margin-top 14u.
- **Donut.**
  - A 184u square SVG with viewBox 184.
  - Three concentric **270° arcs** (from 135° to 405°, centre 92) at r 78, 60 and 42. Each has a 13 stroke with round caps and `pathLength=100`.
  - Each arc has a track at `rgba(246,234,216,.09)`.
  - The value strokes are `#f2b25c`, `#c98a3a` and `#f6ead8`, with dash lengths of 92, 68 and 40 out of 100 (value/50·100, capped at 96).
  - Centre label: "126" at 24u/500 over "hectares" at 12.5u.
- **Legend.** Shifted up 10u, gap 13u. Each item is an 8u colour dot plus its name at 13.5u, with the value under it at 21u/500:
  - Pinot noir 46% (`#f2b25c`)
  - Chardonnay 34% (`#e9a043`)
  - Riesling 20% (`#f6ead8`)

### Barrel Orders card (`#bo`)

- **Card box.** Right 23u, bottom 36u, 550×278u, padding 17u 22u.
- **Header, left.** "Barrel Orders" with the subtitle "Cases ordered per month, next 12".
- **Header, right.** A dropdown button "Next 12 mo ⌄" (38u tall, 14u padding, 13.5u text) followed by two icon buttons: a sliders "filter" icon and an "i".
- **Chart frame.** Absolute at left/right 22u, top 82u, bottom 16u.
  - The grid has columns 42u (y-axis) and 1fr, and rows 1fr and 22u (x-axis).
  - Y labels: 4.0k, 3.5k, 3.0k, 2.5k, 2.0k, 1.5k, 1.0k, 0.5k, 0. They are spaced evenly at 11.5u, 78% opacity.
- **Bars.**
  - 12 bars with gap 11u, padding 0 6u, aligned to the bottom.
  - Months: Sep Oct Nov Dec Jan Feb Mar Apr May Jun Jul Aug.
  - Values: 1.9 3.1 2.7 2.4 2.1 2.3 2.6 2.9 3.0 2.9 2.6 2.3 (k). Each bar's height is value/4 of the plot.
  - Bar fill is `linear-gradient(180deg, rgba(214,160,92,.95), rgba(150,100,48,.75))` with radius 4u at the top and 2u at the bottom.
- **Highlighted bar (`.on`, Oct by default).**
  - Fill: `#ffd089 → #f0a545` with a glow of `0 0 16u rgba(242,178,92,.35)`.
  - Top dot: a white 9u dot sitting on its top edge, ringed `0 0 0 2u rgba(242,178,92,.6)`.
- **Tooltip.**
  - Shape: 28u tall, radius 14u, 11u padding.
  - Fill: `rgba(58,38,18,.95)` with a 1px `rgba(242,178,92,.35)` border.
  - Text: "Oct · 3.1k cases" at 13u/500.
  - Position: anchored over the highlighted bar's centre and top, shifted `translate(-28%, -14u)`.
  - Motion: `left` and `bottom` transition over .25s `--ease`.
- **X labels.** 12u, 80% opacity, centred.

### Block 07 detail card (`#det`, child of the Block 07 marker)

**Position and box.**
- Left 100u, top −300u from the marker anchor (it opens up and to the right of Block 07).
- 262u wide, 9u padding, radius 18u.
- Fill `rgba(31,20,10,.86)` with a 1px `--line2` border, `blur(18px)`, and a shadow of `0 22u 50u rgba(10,5,0,.45)`. `z-index:5`.

**Contents, top to bottom.**
- **Photo.** 128u tall, radius 11u, the grape image. At its top-left (8u in) sits a dark glass chip "Ready to pick" with a 6u amber dot.
- **Body.** Padding 11u 7u 4u.
  - "Block 07 · Pinot noir" at 15.5u/500.
  - "6.2 ha · 14,200 vines · Planted 2009" at 11.5u muted.
  - "24.1 Brix" at 22u/500, followed by an amber "↑ at pick target" at 11u.
  - A stats row at 11u, 70% opacity, spread apart: "Grade A 88%", "Rain 0 mm", "3.1 t to pick".
- **Primary button `.go`.**
  - Full width, 38u tall, radius 11u, amber fill, `--ink` text at 13.5u/600.
  - Two stacked labels:
    - Label A: a grape-bunch icon and "Start picking".
    - Label B: a check icon and "Crew 3 picking now". It starts at opacity 0, translateY 40%.

**Closed state.** Opacity 0, `visibility:hidden`, `translateY(8u) scale(.96)` from origin 0% 70%, `filter:blur(6px)`.

**Open (`.open`) state.** Opacity 1, visible, no transform, no blur. The transitions are opacity .17s linear, transform .2s `--ease` and filter .17s linear, and visibility flips instantly.

## 6. Interactions

1. **Rail hover.** Entering the rail widens it from 63u to 196u over .3s `--ease` and fades the labels in (opacity plus an X slide of −6u→0, delay .12s).
   - The hover pill follows the row under the pointer.
   - Leaving the rail collapses it and hides the hover pill.
2. **Rail click.** The amber active pill slides to the clicked row (.3s `--ease`).
   - Clicking **Harvest** adds `layer-harvest` to `<body>`. The Block 07 fill fades to .34 amber and the two ripe glows fade to .38 (.6s `--ease`), and the **Brix** chip turns on.
   - Clicking any other row removes the layer.
3. **Layer chips.** A click toggles `.on` (amber).
4. **Block 07 pill.** A click toggles the detail card, using the blur-and-scale transition above, and updates `aria-expanded`.
   - Clicks inside the card don't close it.
   - A click anywhere else, or Escape, closes it.
5. **Start picking.** It works once.
   - **Press.** On pointerdown the button darkens to `#d8963f`. On click it gets `.done`:
     - The background becomes `rgba(31,20,10,.6)` with an inset 1px amber ring and `--text` colour.
     - Label A slides up and fades out while label B slides in (.2s each).
     - The check icon is amber.
   - **Chain reaction.** After 300 ms, the following run with a 1−(1−t)³ ease unless noted:

| Start (ms after the click) | Change |
|---|---|
| 300 | Tonnes counts up 48.6 → 49.3 over 800 ms, and the tonnes clip widens 150 → 182 so the sparkline extends to its end. The 11th lollipop appears and grows `scaleY 0→1` (700 ms, `--ease`, origin at its base). |
| 420 | Picked today counts 3,920 → 4,310 over 800 ms, and its clip widens 160 → 190. |
| 540 | The Grade A gauge sweeps 88 → 91 over 800 ms, lighting more ticks, and the number counts with it. |
| 1250 | Pickers flips 14 → 15: the old digit goes up and out (translateY −40%, 160 ms ease-in), then the new one comes up from +40% (260 ms `--ease`). |
| 1700 | Work-order segments 2 and 3 fill one after another (each width 0→100%, 260 ms `--ease`, 250 ms apart). "Progress" counts 25 → 75% over 520 ms, and the step reads "3 of 4" at 2200 ms. |
| 2300 | A new message is prepended: "C3 · Crew 3 · Picking started on Block 07. · now". The list slides down from −1 row height (450 ms `--ease`), the new row fades in (380 ms, 80 ms delay), and the last row fades out over 300 ms and is removed. |

6. **Barrel bars.** Hovering or clicking a bar moves the highlight and the tooltip to it, and the tooltip text becomes "Mon · X.Xk cases". Leaving the bar area returns the highlight to Oct, and on resize the tooltip is placed again.

## 6b. Background loop

- **Setup.** `.bgv` videos sit at `position:absolute; inset:0; width/height 100%; object-fit:cover` over the plate, below the field SVG, vignette and markers. They start at opacity 0 with `transition: opacity .2s linear`, and `.on` sets opacity 1.
- **Start.** 700 ms after the intro starts (when the plate fade has finished), player A seeks to 0 and plays. Once `play()` resolves it gets `.on`, so the still photo cross-fades into the moving clip over 0.2 s; the colours and framing are identical, so only motion appears.
- **Seamless loop (no native `loop`).** A rAF watcher checks the active player. The clip returns to the start still at 4.92 s (frames 124–130 hold it), so when `currentTime ≥ 4.9` (SEAM) the other player seeks to 0, plays, is raised (z-index 1 over 0) and gets `.on` (0.2 s fade, XF). The field SVG, vignette and markers sit above both players (z-index 2 to 4). 240 ms later the old player loses `.on` and pauses, and the roles swap. This repeats forever.
- **Reduced motion.** The videos never start, and the still plate stays.

## 7. Opening animation

The page starts with `html.intro`, in which every `.rv` element and the plate are at opacity 0. The intro runs when both `document.fonts.ready` and the plate's load have resolved. A 2.5 s failsafe runs it anyway, and at 3 s `.intro` is removed in all cases. Every animation uses `fill:backwards` and `--ease` unless noted.

"Rise in" means opacity 0 → 1, translateY 14u → 0 and blur 6px → 0. "From right" uses translateX instead of translateY.

| Element | Delay | Duration | Motion |
|---|---|---|---|
| Plate | 0 | 700 | opacity 0→1, scale 1.03→1 |
| Brand group, user group | 120 | 450 | rise in |
| Harvest Overview | 120 | 450 | rise in |
| Rail | 150 | 450 | from right (translateX 14u) + blur |
| Work order | 230 | 450 | rise in |
| Varietals | 250 | 450 | rise in |
| Messages | 270 | 450 | rise in |
| Barrel Orders | 290 | 450 | rise in |
| Markers 03 / 05 | 350 / 400 | 380 | opacity + translateY 8u |
| Block 07 marker | 650 | 380 | opacity + translateY 8u |
| Layer chips | 650 | 420 | from right (translateX 10u) + blur 4px |
| Field outline | 650 | 900 | stroke draws on (dasharray 1 1, dashoffset 1→0) and opacity 0→.9, `fill:both` |
| Tonnes sparkline clip | 550 | 800 | width 0→150 |
| Picked-today clip | 620 | 800 | width 0→160 |
| Lollipops 1–10 | 550 + i·40 | 600 | scaleY 0→1 from the base |
| Gauge + "88%" | 620 | 800 | 0→88 |
| Donut arcs + "126" | 700 | 800 | dash 0→value, count 0→126 |
| Bars | 700 + i·30 | 600 | scaleY 0→1 from the bottom |
| Oct tooltip | 1350 | — | appears (opacity 0→1) |
| Background loop | 700 | 200 | video player A fades in over the still and keeps looping (§6b) |

The settled state is exactly the 1440×900 layout described in §5.

## 8. Tablet and mobile (`max-width:820px` or `max-aspect-ratio:4/5`)

**Unit and scrolling.**
- The unit becomes `--u: calc(min(100vw,520px)/430)`.
- The page scrolls vertically (`html,body{overflow:auto;height:auto}`).
- `.app` is a flex column with a 12px gap and padding `0 12px 24px`. From 600px wide, the side padding becomes `max(24px, 50vw − 300px)` so the cards sit in a centred column about 600px wide.

**Map.**
- It becomes a relative block at the top: height `min(58svh,520px)`, full-bleed (negative side margins equal to the padding), bottom radius 22px.
- The world box shifts with `translate(-56%,-50%)` so Block 07 stays centred.

**Overlays on the map.**
- **Top bar.** Absolute over the map at padding 12px. The logo is on the left (26px text, 34px mark), and the search pill is hidden. On the right are a 44px bell and the 40px avatar only, with no name.
- **Rail.** It becomes a horizontal dock centred at bottom 14px, padding 5px, with 46px square icon buttons and no labels. The active and hover pills slide with translateX.
- **Layer chips.** They sit in a row at bottom 74px, left 12px.
- **Marker pills.** They shrink to 28px tall and 12px text.
- **Block 05.** Hidden under 480px wide.

**Cards.** All cards become relative and auto-sized, stacked in this order: Harvest Overview (padding 14px), Work order, Varietals, Barrel Orders, Recent Messages (auto height).
- **Work order.** The top row wraps.
- **Barrel chart.** It becomes a 210px-tall in-flow grid with a 34px axis, and the bars sit 5px apart. The filter and info buttons are hidden.
- **Tile chips.** Scaled to .92.

**Detail card.** On small screens it is re-parented to the map. It sits centred at bottom 72px, `min(300px,86vw)` wide, and animates from `translate(-50%,8px) scale(.96)`.

**Text size.** No text is ever below 11px.

## 9. Reduced motion

Under `prefers-reduced-motion: reduce`, every CSS animation and transition is turned off and the intro is skipped: the final state is set at once. The gauge shows 88, the donut is filled, the clips are at rest widths, the outline is solid and the Oct tooltip is shown. The Start picking chain applies its end values immediately, and the new message replaces the last one without sliding.

## 10. Acceptance checklist

- [ ] At 1440×900 the cards sit exactly at the listed u positions. Block 07's outline hugs the bright golden field, and the three markers sit on their blocks.
- [ ] The intro plays in the order above and settles in about 1.6 s with the Oct tooltip showing.
- [ ] The rail widens on hover with a pill following the pointer. Harvest tints the field amber and turns Brix on.
- [ ] Block 07 opens the detail card with a blur/scale fade, and an outside click or Escape closes it.
- [ ] Start picking runs the full chain: 49.3 t, 15 pickers, 4,310 kg, 91%, 3 of 4 at 75%, and the new "Crew 3" message.
- [ ] Bar hover moves the highlight and the tooltip.
- [ ] At 768×1024 and 390×844 there is no sideways scroll, and the map, dock and chips all fit. The detail card stays inside the map, and no text is below 11px.
- [ ] The background mist and vines move continuously with no visible jump at the loop point, and the field outline and markers stay locked to the moving field.
- [ ] Inter is loaded, and both images and the clip load from their URLs.
