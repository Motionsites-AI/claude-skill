# CHAVERSE — recreation brief

Build a single-file landing page for **CHAVERSE**, a fictional Japanese tea house ("A taste of stillness in every cup"). The page has one cinematic load sequence and three full sections stacked top to bottom:

1. **Intro walk-in**: a full-screen video walks the visitor down a lantern-lit lane, through a red noren curtain and up to the counter, where a matcha is whisked. It ends close on that matcha bowl, then zooms out into the hero, where the same matcha bowl sits.
2. **Hero** (`#top`): a lacquer-red scene with a gold sun disc, misty ink mountains and a bowl of whisked matcha on a wooden counter. A huge spaced-out serif wordmark sits above it and pink petals fall. The hero is layered **on top of** the slider: it never scrolls away, it dissolves in place into the first slide (Uji Matcha, same bowl, same spot).
3. **Tea slider** (`#teas`, 100vh, under the hero): six teas, each a full-screen "slide". Slides switch with a translucent ink-brush sweep from left to right, then the title types in, the ingredients pop one by one and gold rings ripple under the bowl. It responds to the arrows, the thumbnails, drag/swipe, the wheel, the keyboard and an autoplay.
4. **Menu** (`#menu`): a paper-coloured editorial section, "SIX TEAS. / SIX RITUALS.", with six bowl cards that reveal on scroll.

Everything is plain HTML, CSS and vanilla JavaScript with the Web Animations API. There is no framework and no animation library. The page is one `index.html`.

---

## 1. Assets (exact URLs)

All files are in this repository's `assets/` folder and on its GitHub Pages copy. The pictures the page loads are WebP, scaled down from the sources: the poster and the plates are 1920 px wide, the hero scene 2400 px and the bowls 1600 × 1600. The source sizes in the notes are what the crop maths uses. Use the URLs below exactly as written.

| Role | URL | Notes |
|---|---|---|
| Walk-in video (1920×1080, 25 fps, 10.0 s, no audio) | https://motionsites-ai.github.io/chaverse-tea-house/assets/walk.mp4 | `<video muted playsinline preload="auto">`; played at 2.5× (about 4 s). |
| Walk poster (first frame of the walk) | https://motionsites-ai.github.io/chaverse-tea-house/assets/poster.webp | Shown over the video until it fires `playing`. |
| Hero scene (2688×1520 source) | https://motionsites-ai.github.io/chaverse-tea-house/assets/hero.webp | Red stage, gold sun, ink mountains, lanterns at the edges, baked-in hojicha bowl on the counter, always covered by the Uji Matcha bowl crop (see 4.2). |
| Slide plate 1, Uji Matcha (cream washi + plum branch) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-matcha.webp | Every plate is 2688×1520 (about 16:9), with a wooden counter along the bottom 15%. |
| Slide plate 2, Kyoto Hojicha (amber, gold sun, mountains) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-hojicha.webp | |
| Slide plate 3, Shizuoka Sencha (indigo dawn, Mount Fuji) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-sencha.webp | |
| Slide plate 4, Tokyo Genmaicha (toasted gold, moon) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-genmaicha.webp | |
| Slide plate 5, Nara Sakura-yu (blush pink, blossoms) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-sakura.webp | |
| Slide plate 6, Kagoshima Kuro (charcoal, gold enso ring) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-kuro.webp | |
| Bowl 1, matcha chawan (transparent) | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-matcha.webp | Crop box in source pixels (x, y, w, h of 2048×2048): 305, 340, 1435, 1372 |
| Bowl 2, hojicha chawan | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-hojicha.webp | 347, 489, 1332, 1217 |
| Bowl 3, celadon sencha yunomi | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-sencha.webp | 363, 306, 1294, 1411 |
| Bowl 4, tenmoku genmaicha bowl | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-genmaicha.webp | 234, 320, 1562, 1419 |
| Bowl 5, porcelain sakura-yu bowl | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-sakura.webp | 238, 325, 1556, 1429 |
| Bowl 6, black raku kintsugi bowl | https://motionsites-ai.github.io/chaverse-tea-house/assets/bowl-kuro.webp | 273, 356, 1497, 1345 |
| Plum-branch corner (the menu's two bottom corners) | https://motionsites-ai.github.io/chaverse-tea-house/assets/plate-matcha.webp | This is plate 1 again, cropped with CSS to source box x 0, y 740, w 640, h 530. |
| Ingredient sheet (18 objects, 6 columns × 3 rows, on flat blue #0028FF) | https://motionsites-ai.github.io/chaverse-tea-house/assets/ingredients.png | 2688×1520; each cell is 448×506. Chroma-key the blue to transparency, crop each cell to its alpha bounding box plus 6 px padding, and store each crop as a transparent WebP (max 320 px wide). The standalone file embeds these 18 crops as base64. |
| Ink brush source (for the sweep smear) | https://motionsites-ai.github.io/chaverse-tea-house/assets/ink-brush.png | A black sumi dry-brush stroke on white, 2688×1152. The smear texture below is built from it. |

**Bowl crops.** Each bowl is a `div.bw` with `role="img"`, not an `<img>`. Its CSS is: background-image the bowl URL, `background-repeat: no-repeat`, `background-size: (2048 / w × 100)% auto`, `background-position: (x / (2048 − w) × 100)% (y / (2048 − h) × 100)%` and `aspect-ratio: w / h`. That shows exactly the crop box and no transparent padding. Set these with a small `crop(el, {u, box:[x,y,w,h,W,H]})` helper. The plum corner uses the same method with `background-size: 420% auto` and `background-position: 0 74.75%` on a box with `aspect-ratio: 640 / 530`.

**Ingredient file names** (in sheet order, row 1 → row 3, left to right): tencha, chasen, nerikiri, hoji-stems, chashaku, monaka, sencha-leaves, yuzu, kyusu, genmai, senbei, tea-sprig, salted-sakura, sakura-branch, sakura-mochi, kuro-leaves, kuromame, gold-leaf. Each becomes `ing-<name>.webp`.

**Ink smear texture (`smear.webp`, 900×1050, transparent).**
- Every pixel is the near-black ink colour rgb(18, 12, 10). Only the alpha changes.
- Alpha comes from the dry-brush stroke: crop the stroke's ragged right half (x 52–96 %, y 24–74 % of the source), scale it to fill the canvas, then stack a few vertically offset copies so it reads as long horizontal bristle streaks.
- Shape it horizontally (u = x / width): a dense core around u ≈ 0.45 where alpha is near 1, fading to streaky transparency towards both the left and the right edges.
- The result looks like a smeared ink stroke with flying white gaps. The new slide must show through the gaps. It is never a solid black block.

---

## 2. Fonts

Self-host these as WOFF2 files (the standalone base64-embeds every one), with the latin and latin-ext subsets from Google Fonts:

| Family | Weights / styles | Used for |
|---|---|---|
| Cormorant Garamond | 300, 400, 500, 400 italic | Wordmark (300), slide titles (400), taglines and counter (400 italic), card titles (500), menu headline (400), nav logo (400) |
| Jost | 300, 400, 500 | All UI text: nav links, eyebrows, labels, paragraphs (300), buttons (500), tagline under the wordmark (400) |
| Noto Serif JP | 300, 500 (subset with only the characters used) | Japanese lines (300) and the giant vertical kanji (500) |

Google Fonts sources: https://fonts.google.com/specimen/Cormorant+Garamond · https://fonts.google.com/specimen/Jost · https://fonts.google.com/specimen/Noto+Serif+JP. Use `font-display: swap`.

Font stacks: `--serif: 'Cormorant Garamond', 'Noto Serif JP', Georgia, serif` · `--sans: 'Jost', system-ui, sans-serif` · `--jp: 'Noto Serif JP', serif`.

---

## 3. Head, colours and the scale unit

- Title: "Chaverse — A Taste of Stillness in Every Cup". The viewport meta is `width=device-width, initial-scale=1`.
- Colour tokens:

  | Token | Value | Use |
  |---|---|---|
  | red | #7a1c1a | hero stage |
  | gold | #e0b860 | dark-slide accents and stripes |
  | cream | #f7f2e9 | hero text and light text on dark slides |
  | paper | #f3e3d6 | menu background and body |
  | ink | #2a1210 | text on light slides and the menu |
  | vermilion | #c7483b | reserved accent |
  | muted text, light slides | #6e5a52 | |
  | gold line, light slides | #b8924a | |
  | kanji watermark, light | rgba(184,146,74,.22) | |
  | kanji watermark, dark | rgba(224,184,96,.17) | |
  | muted text, dark slides | rgba(247,242,233,.74) | |
  | menu accent line 2 | #a8823c | |
  | html background | #140b09 | |
  | intro background | #120a08 | |

- The scale unit is `--u: min(1vw, 1.6vh)`, used for every desktop size. In portrait or mobile layouts it switches to `--m: min(1vw, .5vh)`.
- Reset: `box-sizing: border-box` everywhere, zero margins, `-webkit-font-smoothing: antialiased`, `overflow-x: hidden` on body, and images `display: block`. While the intro plays the body has class `locked` (`overflow: hidden; height: 100vh; touch-action: none`).
- Set `history.scrollRestoration = 'manual'` and `scrollTo(0, 0)` on load.

---

## 4. DOM, in order, with desktop measurements

### 4.1 Intro overlay (`#intro`)
- `position: fixed; inset: 0; z-index: 60; background: #120a08`.
- It contains the poster `<img>` (z 1, `object-fit: cover`, opacity transition .2 s) and the walk `<video>` (`object-fit: cover`), both full-screen.
- When the video fires `playing`, add class `playing` to `#intro`; the poster fades to 0.
- When the intro ends, add class `gone` (`display: none`).

### 4.2 Hero (`#top`)
- Size: `position: absolute; left: 0; right: 0; top: 0; height: 100vh; min-height: 600px; overflow: hidden; background: #7a1c1a; z-index: 20; touch-action: none`. It covers `#teas` exactly. Class `off` = `visibility: hidden; pointer-events: none`.
- Markup: `<div class="scene"><div class="bgbox"><img class="bg"><div class="hbowl bw" role="img" aria-label="uji matcha"></div></div></div>`, then the petals canvas, then `.mark`.
- `.scene`: `position: absolute; inset: 0; transform-origin: 50% 78%` (this is what zooms).
- `.bgbox`: absolutely positioned, sized in JS with object-fit-cover maths for the 2688×1520 hero image: `w = W, h = W / (2688/1520)`; if `h < H` then `h = H, w = H × 2688/1520`; `left = (W − w)/2`, `top = (H − h) × .7` (W, H = `#top` size). Recompute on resize.
- `img.bg` fills `.bgbox` (100% × 100%), using the hero scene URL.
- **`.hbowl`: the matcha bowl.** The hero image has a hojicha bowl baked in at x 1062–1634, y 882–1298. Cover it with the Uji Matcha bowl crop (bowl 1, the same `crop()` helper as the slides): `position: absolute; left: 38.99%; top: 48.36%; width: 22.32%` of `.bgbox`, `filter: sepia(.08) saturate(1.04) brightness(.98)`, plus a soft contact shadow `::after` (left/right 14%, bottom −2.5%, height 8%, radial gradient rgba(12,5,2,.5) → 0, z −1). The baked bowl must be completely hidden.
- `canvas.petals`: full-size, z 2, pointer-events none, with 22 petals (12 when the viewport is under 760 px wide).
- `.mark` (z 3, centred, top 15%, cream text):
  - `h1#word` "CHAVERSE": Cormorant 300, size `--u × 6.2`, letter-spacing .42em, a negative right margin of .42em so it optically centres, line-height 1. Each letter sits in its own `span` (inline-block, starts at opacity 0).
  - `p#tagline` "A TASTE OF STILLNESS IN EVERY CUP": Jost 400, `max(11px, --u × 1.02)`, letter-spacing .42em, the same negative right margin, top margin `--u × 2.2`, starts at opacity 0.

### 4.3 Slider (`#teas`)
- Size: `height: 100vh; min-height: 600px; overflow: hidden; user-select: none; cursor: grab` (grabbing while dragging).
- It sets `--E: 36vw`, the width of the sweep's soft leading zone.
- Text colour variables switch with class `dark` (slides 2, 3 and 6). Light: text #2a1210, muted #6e5a52, stripe #c9a35a. Dark: text #f7f2e9, muted rgba(247,242,233,.74), stripe #e0b860.
- Until the first entrance, class `pre` hides `.head`, `.ings` and `.side` (opacity 0).

Children, back to front:

1. **`#layers`** holds six `.layer` divs, one per tea, all built once at start (never swap `src`). Each is `position: absolute; inset: 0; overflow: hidden`. The current layer has z-index 2, the others 1, and the incoming layer gets 3 during a sweep. Every layer carries its own light/dark variables.

   Each layer contains a `.mover` (left 0, full height, width `calc(100% + var(--E))`) with two children:
   - **`.clip`**: left 0, width `calc(100% − var(--E))`, `overflow: hidden`. Inside it is an `.inner` (`inset: 0`) containing:
     - **`img.plate`**: cover, `object-position: 50% 100%`.
     - **`.head`** (absolute, top 13.2%, full width, centred, z 5):
       - `.eyebrow`: "No. 01 —— KANSAI · UJI". Jost 400, `max(10px, --u × .85)`, letter-spacing .22em. Flex-centred with a gap of `--u × 1.2`. The dash is an `i`: `--u × 3.2` wide, 1 px high, in the text colour at 50% opacity.
       - `.jp`: the Japanese name. Noto Serif JP 300, `max(10px, --u × 1)`, letter-spacing .38em, top margin `--u × 1`, muted colour.
       - `h2.title`: the tea name. Cormorant 400, `--u × 5.6`, letter-spacing .08em, line-height 1.05, top margin `--u × .7`. Each word sits in a `b.w` (inline-block, `white-space: nowrap`, inherited weight) so a word never breaks mid-word. Each letter sits in its own inline-block `span`.
       - `.tag`: Cormorant italic, `--u × 1.85`, top margin `--u × .7`.
     - **`.ings`** (absolute, left 13.3%, top 24%, height 58%, `translateX(−50%)`, z 5): a column of 3 items, space-between, centred. Each `.ing` is a column with a gap of `--u × .9`:
       - `.im` box: `--u × 9.6` wide × `--u × 8.4` high, contents centred.
       - The `img` inside has `max-width` and `max-height` 100% and a drop-shadow of `0 (--u × .6) (--u × .8) rgba(20,8,4,.28)`.
       - The label `span`: Jost, `max(9px, --u × .72)`, letter-spacing .24em, muted colour, no wrap.
     - **`.kanji`** (absolute, left 30.5%, top 41%, `translateX(−50%)`, z 3): Noto Serif JP 500, `--u × 10.4`, line-height 1.08, `writing-mode: vertical-rl`, watermark colour.
     - **`.bowl`** (absolute, left 50.4%, bottom 16.5%, width `--u × 27`, `translateX(−50%)`, z 4):
       - `div.bw` crop of the tea's bowl.
       - A soft contact shadow `::after`: left and right 12%, bottom −3%, height 10%, round, `radial-gradient(closest-side, rgba(12,5,2,.55), transparent)`, z −1.
       - Behind the bowl, `.rings` (absolute, left 50%, bottom −6%, width 118%, `aspect-ratio: 4.2 / 1`, centred, z −1) holds two `i` ellipses: `inset: 0`, 1 px border rgba(232,196,120,.9), `border-radius: 50%`, opacity 0.
     - **`.side`** (absolute, left 70%, top 44.5%, width `--u × 21`, z 5):
       - Paragraph: Jost 300, `max(12px, --u × 1.33)`, line-height 1.6, muted colour.
       - `a.btn` "EXPLORE TEA ▸" linking to `#menu`: inline-flex, gap `--u × 1`, top margin `--u × 3`, 1 px border in the text colour, padding `--u × .95` / `--u × 1.8`, Jost 500, `max(10px, --u × .85)`, letter-spacing .28em. The ▸ is a 7×8 SVG triangle.
       - Button hover: background in the text colour, text colour #f3e3d6 (#2a1210 on dark slides), with a .3 s transition.
     - **`.dim`**: `inset: 0`, #120c0a, opacity 0. Reserved and kept at 0.
   - **`img.smear`**: the ink smear texture. Absolute, top 0, full height, `left: calc(100% − var(--E) − var(--E) × .54)`, width `calc(var(--E) × 1.2)`, opacity 0, z 9. It moves with the mover, so it always covers the clip's hard right edge.

2. **`.stripes.l` and `.stripes.r`**: thin vertical gold pinstripe borders.
   - Full height, width `--u × 3.2`, z 2, opacity .85. Left: `left: --u × .6`. Right: `right: --u × .6`, mirrored with `scaleX(−1)`.
   - Background: `linear-gradient(90deg, transparent 0 14%, stripe 14% 22%, transparent 22% 46%, stripe 46% 52%, transparent 52% 74%, stripe 74% 78%, transparent 78%)`.

3. **`nav`** (absolute top, height 10%, flex space-between, padding 0 `--u × 6.2`, z 6; its colour transitions over .6 s):
   - Logo "CHAVERSE": Cormorant 400, `--u × 1.55`, letter-spacing .42em, links to `#top`.
   - Centre links HOME, OUR TEAS, OUR MENU (`#top`, `#teas`, `#menu`): Jost 400, `max(10px, --u × .82)`, letter-spacing .22em, opacity .88 (1 on hover), gap `--u × 3`.
   - A right spacer, `--u × 12` wide. There is no CTA button.

4. **`.bar`** (absolute bottom, height 13%, flex space-between, padding 0 `--u × 6.2`, z 6, always cream #f7f2e9 because it sits on the wooden counter):
   - **Counter `.count`**: Cormorant italic, `--u × 2.6`, min-width `--u × 16`. It reads "01 —— 06": the current number in a `b#cur`, a 1 px rule `--u × 5` wide at 60% opacity, and "06" in a `small` at .72em.
   - **`.rail`** (gap `--u × 1.15`):
     - **Arrows** `#prev` and `#next`: circles `--u × 3.3` (min 30 px), 1 px border rgba(247,242,233,.75), with a chevron SVG at 38% size. Hover background rgba(247,242,233,.14).
     - **`.thumbwrap`** between the arrows holds `#thumbs`: six round buttons, `--u × 3.6` (min 28 px), gap `--u × 1.1`, 1 px border rgba(247,242,233,.35), background #2b1a12, `overflow: hidden`. Each contains the tea's bowl crop, positioned absolute at width 150%, left −25%, top −6%.
     - Active thumb: class `on`, border #f7f2e9, `scale(1.14)`, transitions .35 s.
     - `#tl`: a 1 px cream line `--u × 2` wide at bottom `−(--u × 1.4)`. It slides under the active thumb with `transform: translateX(...)` (.6 s, cubic-bezier(.6,0,.2,1)).
   - **`.hint`** "⟵ DRAG TO EXPLORE": Jost, `max(9px, --u × .78)`, letter-spacing .24em, right-aligned, min-width `--u × 16`. The arrow is a 40×8 SVG line with an arrowhead.

5. **`canvas.petals`**: full-size, z 8, with 8 petals (5 on small screens).

### 4.4 Menu (`#menu`)
- Background #f3e3d6, text #2a1210. Padding `--u × 7.5` top, 8.6% sides, `--u × 9` bottom. `overflow: hidden`.
- **Two `.plum` corners**: absolute at the bottom, width `--u × 26`, `aspect-ratio: 640 / 530`, cropped from plate 1 as in section 1. `mix-blend-mode: multiply`. Mask: `radial-gradient(120% 100% at 0 100%, #000 40%, transparent 72%)`. The left one sits at left 0; the right one at right 0, mirrored.
- **`.mhead`**: a grid of `1fr` and `--u × 24`, gap `--u × 4`, items aligned to the end.
  - Left column, eyebrow: "OUR MENU —— 六種" (the kanji in Noto Serif JP), colour #6e5a52, letter-spacing .42em.
  - Left column, `h2`: "SIX TEAS." with a block `em` "SIX RITUALS." in #a8823c, not italic. Cormorant 400, `--u × 6.6`, line-height 1.02, letter-spacing .02em, top margin `--u × 3`.
  - Right column, paragraph: "Six distinct teas, six mindful moments. From vibrant matcha to mellow hojicha, each cup invites you to slow down, breathe, and be present." Jost 300, `max(12px, --u × 1.12)`, line-height 1.75, #6e5a52.
- **`#cards`**: a 2-column grid, each column `--u × 24`, centred, column gap `--u × 14`, row gap `--u × 6`, top margin `--u × 7`.
  - Each card is centred and has:
    - `.cimg` (height `--u × 17`, bowl aligned to the bottom) containing a bowl crop `--u × 19` wide with drop-shadow `0 (--u × 1.4) (--u × 1.3) rgba(60,30,15,.25)`.
    - `h3`: Cormorant 500, `--u × 1.75`, letter-spacing .24em, top margin `--u × 2.4`.
    - A two-line caption: Jost 300, `max(12px, --u × 1.1)`, line-height 1.65, #6e5a52.

---

## 5. Content (six teas)

| # | Title | Eyebrow region | Japanese line | Kanji | Tagline | Theme | Ingredients (file → label) |
|---|---|---|---|---|---|---|---|
| 01 | UJI MATCHA | KANSAI · UJI | 宇治抹茶 | 抹茶 | Whisked Slow, Sipped Slower. | light | tencha → TENCHA LEAF; chasen → BAMBOO WHISK; nerikiri → WAGASHI |
| 02 | KYOTO HOJICHA | KANSAI · KYOTO | 京都ほうじ茶 | 焙茶 | Roasted Low, Poured Warm. | dark | hoji-stems → ROASTED STEMS; chashaku → TEA SCOOP; monaka → MONAKA |
| 03 | SHIZUOKA SENCHA | CHŪBU · SHIZUOKA | 静岡煎茶 | 煎茶 | Steamed Bright, Drunk Young. | dark | sencha-leaves → SENCHA NEEDLES; yuzu → YUZU; kyusu → KYUSU POT |
| 04 | TOKYO GENMAICHA | KANTŌ · TOKYO | 東京玄米茶 | 玄米 | Toasted Rice, Easy Comfort. | light | genmai → TOASTED RICE; senbei → SENBEI; tea-sprig → TEA LEAF |
| 05 | NARA SAKURA-YU | KINKI · NARA | 奈良桜湯 | 桜湯 | Spring, Steeped in a Cup. | light | salted-sakura → SALTED SAKURA; sakura-branch → CHERRY BRANCH; sakura-mochi → SAKURA MOCHI |
| 06 | KAGOSHIMA KURO | KYŪSHŪ · KAGOSHIMA | 鹿児島黒茶 | 黒茶 | Dark Roast, Gold Finish. | dark | kuro-leaves → DARK ROAST; kuromame → KUROMAME; gold-leaf → GOLD LEAF |

Slide paragraphs:
1. "From the misty hills of Uji, this matcha carries a centuries-old tradition, yielding a smooth, rich flavour and a quiet energy."
2. "Leaves and stems roasted over charcoal until they turn copper, for a toasty cup with almost no bitterness and a gentle, late-night calm."
3. "Steamed within hours of picking beneath Mount Fuji, these needle-thin leaves brew a clear golden cup, grassy, sweet and gently brisk."
4. "Green tea folded with fire-toasted brown rice, a few grains popped open, for a nutty, honest cup that once kept tea within everyone's reach."
5. "Salted cherry blossoms unfurl in hot water, a pale pink cup poured at weddings and spring gatherings, floral, soft and lightly savoury."
6. "A deep, smoky roast from the volcanic south, served in black raku and finished with a fleck of gold, bold enough for the longest night."

Menu cards (title, then the caption's two lines):
- MATCHA: "Vibrant, fresh and full of life." / "A moment of pure clarity."
- HOJICHA: "Roasted, mellow and comforting." / "A quiet end to the day."
- SENCHA: "Bright, grassy and clean." / "The everyday cup of Japan."
- GENMAICHA: "Nutty, toasty and warm." / "Comfort in every sip."
- SAKURA-YU: "Floral, soft and lightly salted." / "Spring held in both hands."
- KURO: "Smoky, deep and bold." / "A slow cup for the long night."

The eyebrow number is two digits ("No. 01"). The counter shows the same two digits.

---

## 6. Load sequence (timeline)

| Time | What happens |
|---|---|
| 0 | The page is locked (no scroll). The intro overlay shows the poster. Every plate, bowl and ingredient image starts preloading. |
| Video `canplaythrough` (fallback: play anyway after 3.5 s) | Set `playbackRate = 2.5` and call `play()`. On `playing`, the poster fades out over .2 s. The 10 s walk lasts about 4 s on screen: down the lantern lane, through the noren, up to the counter, the whisk lifting from the matcha. |
| When `currentTime ≥ duration − 0.875 s` (= .35 × rate), or `ended` | **endIntro**, which runs once: |
| endIntro + 0 | **Zoom-out into the hero (the walk ends close on one bowl, then the camera pulls back and the hero builds around that same bowl).** Add class `out` to `#intro` (background transparent). The hero `.scene` zooms from `scale(1.4)` to `scale(1)` over 1100 ms with cubic-bezier(.22,.8,.3,1), origin 50% 78%; 1.4 lines the hero's matcha bowl up with the walk's last frame. The walk video zooms with it, same origin and easing: keyframes `scale(1)` → `scale(1)` at offset .15 → `scale(1/1.4)`, 1100 ms. Its edges melt away: `#intro.out video` gets a mask of three intersected layers, `radial-gradient(ellipse var(--vr) var(--vr) at 50% 72%, #000 38%, transparent 100%)`, `linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)` and the same vertically (`mask-composite: intersect`); `--vr` is a registered `@property` (percentage, initial 240%) animated 240% → 60% over 300 ms, cubic-bezier(.2,.7,.3,1). The overlay's opacity holds at 1 to offset .15, then fades to 0 (650 ms total, ease-out), then gets `display: none`. No dark frame or hard video edge may ever show. |
| endIntro + 700 ms + i × 70 ms | Wordmark letter i (0–7) goes from opacity 0, `translateY(.18em)`, `blur(8px)` to opacity 1, no transform, `blur(0)` over 700 ms with cubic-bezier(.2,.7,.2,1). |
| endIntro + 1500 ms | The tagline fades from opacity 0, `translateY(8px)` to opacity .92 over 800 ms (ease-out). |
| endIntro + 1600 ms | Remove the body's `locked` class. |
| endIntro + 3460 ms (700 + 8 × 70 + 700 + 1500 hold) | **reveal()**, unless the visitor already triggered it: the hero dissolves in place into slide 1 (see 7.2). |
| Failsafes | Call endIntro after 12 s regardless. On a video `error`, call it after 400 ms. If `play()` rejects, call it after 600 ms. With `prefers-reduced-motion`, call it immediately (the video doesn't play). |

The petals run from the start on both canvases (see section 8).

---

## 7. Slider behaviour

### 7.1 Building
- Build all six layers once from one template.
- Fill each layer's plate, eyebrow, Japanese line, tagline, kanji, paragraph, bowl crop (`aria-label` = the tea name) and three ingredients.
- Split the title into words and letters; keep the letter spans per layer.
- Build the six thumbnails; clicking one jumps to that tea.
- Start with layer 0 at z 2 and set the bar to slide 0.

### 7.2 First entrance: hero → slide 1, in place (no page scroll)
- **reveal()** runs once per visit to the hero. It is triggered by the auto timer above, a wheel impulse or sustained scroll (either direction) while the hero shows, a pointer drag/swipe of more than 40 px on the hero, ArrowRight / ArrowDown / Space, or the OUR TEAS link.
- It cancels layer 0's animations, sets the bar to slide 0, then over D = 750 ms with cubic-bezier(.4,0,.2,1): `.mark` fades to 0 and `translateY(−14px)` (D × .6); `.scene` scales 1 → 1.035; `#top` fades 1 → 0, then gets class `off`. At the same time run `enter(layer 0, t0 = D × .35)`, so Uji Matcha's title types in as the hero clears. The slide-1 bowl sits where the hero bowl was, so it reads as the hero turning into the first slide.
- Then arm the autoplay with a 4800 ms delay (4200 + 600).
- **backToHero()** reverses it (only on tea 01 and when nothing is animating): remove `off`, fade `#top` 0 → 1 and `.scene` 1.035 → 1 over 750 ms, `.mark` back in with a 225 ms delay, stop the autoplay, then re-add `pre` to `#teas`.
- The nav's HOME/logo links (`#top`) jump to tea 01 if needed and then call backToHero(); OUR TEAS calls reveal().

### 7.3 `enter(layer, letters, t0)`: content entrance
- Remove the `pre` class. Skip everything else under reduced motion.
- Default easing is E = cubic-bezier(.22,.7,.25,1).
- **Fade helper**: animates `opacity: 0, translate: 0 y px` to `opacity: 1, translate: 0 0` with `fill: both`. Animate the CSS **`translate` property, not `transform`**, so it never overrides an element's own `translateX(−50%)`.

| Element | Delay after t0 | Duration | Motion |
|---|---|---|---|
| Eyebrow | 0 | 560 ms | fade, y 10 px |
| Japanese line | 70 ms | 560 ms | fade, y 10 px |
| Title letter k (all words in sequence) | 120 + k × 38 ms | 520 ms | opacity 0 → 1, `translateY(.28em)` → none; E. It types in from left to right. |
| Tagline | 160 + n × 38 ms (n = number of letters) | 620 ms | fade, y 8 px |
| Side block (paragraph + button) | 260 + n × 24 ms | 700 ms | fade, y 14 px |
| Ingredient k (0–2) | 240 + k × 150 ms | 620 ms | keyframes `scale(.45)` opacity 0 → `scale(1.07)` opacity 1 at offset .62 → `scale(1)`; cubic-bezier(.3,.7,.35,1). Each one pops in turn. |
| Gold ring k (0–1) | 120 + k × 260 ms | 1400 ms | `scale(.42)` opacity 0 → opacity .95 at offset .14 → `scale(1.32)` opacity 0; cubic-bezier(.2,.6,.3,1). The ellipses ripple outwards under the bowl. |

### 7.4 `jump(i)`: the ink-sweep slide change
- **Guards.** If i is already current and nothing is running, return. If a sweep is running, queue i (one deep: the latest request replaces the queued one) and return. Clear the autoplay timer and set `busy`.
- **Prepare.** `from` = the current layer and `to` = layer i. Cancel every running animation inside `to`. Then wait for `to`'s images to decode (`img.decode()` on the plate and ingredients, plus the preloaded bowl image), capped at 700 ms.
- **Update the bar.** Set the index and update the bar: toggle `#teas.dark`, write the counter, set the active thumb and move `#tl` under it.
- **Raise the new layer.** Give `to` class `sweep` and z-index 3. The old layer stays painted underneath, so it is never blank.
- **Sweep.** SWEEP = 900 ms, easing cubic-bezier(.62,.04,.3,1), `fill: both`:
  - `.mover` goes from `translateX(−span)` to `translateX(0)`, where span = the mover's width (100vw + 36vw).
  - `.inner` counter-moves from `translateX(+span)` to 0, so the content stays put on screen while the clip window travels from left to right.
  - The smear rides on the mover, over the clip's moving right edge. Its opacity runs .92 → .92 (offset .8) → 0 over SWEEP + 300 ms (ease-in).
  - The result is a translucent streaky ink stroke dragged across the screen, with the new tea already visible through it and behind it. It dissolves as it leaves on the right.
- **Entrance.** At the same time, call `enter(to, letters, SWEEP × .45)`, so the text starts typing while the ink is mid-screen.
- **Finish (after SWEEP + 330 ms).** Cancel the old layer's animations, set the old layer to z 1, the new one to z 2, remove `sweep` and clear `busy`. If a different index is queued, jump to it; otherwise re-arm the autoplay.
- **Performance rules, which matter.** Use transforms only. No CSS `mask-image` on moving layers, no blur filters on the slide content, and no `will-change` on many small elements (only on `.mover`, `.inner` and the bowl crop). It must hold 60 fps.

### 7.5 Stepping, input and autoplay
- **`step(dir)`.** Steps are at least 1250 ms apart. A step requested inside that window is stored as pending and fires when the window ends (a timer, so it never needs another event). `go(dir)` wraps around modulo 6.
- **Arrows.** `#next` calls step(+1) and `#prev` calls step(−1). Thumbnail clicks jump directly.
- **Keyboard.** ArrowRight and ArrowLeft step while the slider fills the screen.
- **Drag and swipe.** Images in `#teas` get `-webkit-user-drag: none` so Chrome's native image drag never swallows the gesture. On `pointerdown` on `#teas` (ignored on links and buttons), record x and y, and add class `drag` for mouse. On `pointermove`, once |dx| > 60 px and |dx| > 1.2 × |dy|, fire once: step(dx < 0 ? +1 : −1). End on `pointerup` or `pointercancel`. `#teas` has `touch-action: pan-y`.
- **Autoplay.** HOLD = 4200 ms. When the timer fires, if the tab is hidden, a sweep is running, a step is pending, a drag is active, or the slider isn't shown (its top above 35% of the viewport height and its bottom below 65%), re-arm with 900 ms instead. Otherwise step forward. Re-arm when the tab becomes visible again. Never autoplay under reduced motion.

### 7.6 Wheel and page snapping (non-passive wheel listener)
- While the body is `locked` or a snap is running, call `preventDefault` and ignore the event.
- **Normalise the delta.** Use the larger of deltaY and deltaX; multiply by 33 for line mode and by `innerHeight` for page mode. Ignore |d| < 1.
- **Detect impulse vs sustained scroll** (ported from a word slider: never gate on silence alone):
  - Keep the last 8 absolute deltas.
  - If more than 180 ms passed since the previous event, clear the history and set `armed = true`.
  - prev = the last 4 deltas, avg = their mean.
  - If this delta is smaller than 97% of the previous one, re-arm.
  - **Impulse** = armed and (no history, or a > avg × 1.35 + 2). An impulse disarms.
  - **Sustained** = at least 2 previous deltas, a ≥ avg × .98, a ≥ 8, and at least 1100 ms since the last step.
- **Routing.** top = `#teas.getBoundingClientRect().top`.
  - **Hero showing** (or dissolving): always preventDefault; an impulse or sustained scroll calls reveal().
  - **Part-way above the slider** (top > 2): scrolling down → preventDefault and snap to the slider.
  - **Below the slider** (top < −2): scrolling up while the slider is still within one viewport → preventDefault and snap back to it. Otherwise native.
  - **Slider fills the screen**: always preventDefault. Act only on an impulse or sustained scroll:
    - down on the last tea (06): on an impulse, snap to the menu (top of `#menu`) over 1100 ms;
    - up on the first tea (01): on an impulse, backToHero() (in place, no scroll);
    - otherwise: step(dir).
- **`animScroll(to, dur = 1000)`.** A rAF tween of `scrollTo` with easeInOutCubic (p < .5 ? 4p³ : 1 − (−2p + 2)³ / 2). While it runs, `snapping` is true. 160 ms after it finishes, set `snapping` false, clear the wheel history and set `armed` false, so leftover momentum doesn't fire a step.

---

## 8. Petals (canvas)
- Each canvas runs its own rAF loop, at DPR up to 2, and resizes on window resize. An IntersectionObserver pauses drawing while the canvas is off screen.
- **Spawn.** x is random across −10% to 110% of the width; y is random over the height at start, or −20 px minus up to 30% of the height on respawn. Size s 6–13 px, fall speed vy 26–56 px/s, drift vx 14–36 px/s, rotation random with spin vr ±1.1 rad/s, phase random, flutter frequency f .6–1.5.
- **Each frame** (dt capped at .05 s): ph += dt × f × 2; x += (vx + sin(ph) × 18) × dt; y += vy × dt; rotation += vr × dt. Respawn at the top once y > H + 20 or x > W + 30.
- **Draw.** Translate, rotate, then `scale(1, .55 + .45 × |sin ph|)` for the fluttering tilt. The petal shape is a quadratic leaf: from (−s, 0), curve via (−.2s, −.75s) to (s, −.12s), line to (.72s, 0), line to (s, .12s), curve via (−.2s, .75s) back to (−s, 0). The notch at the tip makes it a sakura petal. Fill with a linear gradient from rgba(250,214,218,.95) to rgba(236,160,172,.9).

---

## 9. Menu reveal
- Every `.rv` element (the eyebrow, h2, paragraph and each card) starts at opacity 0, `translateY(40px)`.
- An IntersectionObserver (threshold .18) animates each one once to opacity 1, no transform, over 900 ms with cubic-bezier(.2,.7,.2,1). Delay = (index among its `.rv` siblings mod 2) × 140 ms, so the two cards in a row arrive in a slight stagger.

---

## 10. Tablet and mobile (`(max-aspect-ratio: 4/5), (max-width: 760px)`)
All sizes use `--m = min(1vw, .5vh)`.

**Hero**
- `.mark` top 18%.
- Wordmark `--m × 9.4`, letter-spacing .3em.
- Tagline `max(9px, --m × 2.4)`, letter-spacing .3em, top margin `--m × 4`.

**Slider**
- **Nav:** height 8%, padding `--m × 7`, logo `--m × 3.6`, link gap `--m × 4`, links `max(9px, --m × 2.2)`, no spacer.
- **Stripes:** width `--m × 4.5`.
- **Head:** top 10%, padding 0 6%. Eyebrow `max(9px, --m × 2.3)`. Japanese line `max(10px, --m × 2.6)`. Title `--m × 9.2`. Tagline `--m × 4`.
- **Ingredients:** become a centred row at top 31%, 84% wide, space-around. Item boxes `--m × 15` × `--m × 12`; labels `max(8px, --m × 1.9)`.
- **Kanji:** right 6%, top 60%, no transform, `--m × 12`.
- **Side block:** centred at top 46%, 80% wide, text centred. Paragraph `max(12px, --m × 3.1)`, max 34em.
- **Button:** `max(9px, --m × 2.2)`, padding `--m × 2` / `--m × 3.6`.
- **Bowl:** `--m × 58` wide, bottom 13.5%.
- **Bar:** height 11%. Counter `--m × 5`. Thumbs `--m × 7`, gap `--m × 1.6`. Arrows `--m × 7`. The drag hint is hidden.

**Menu**
- Padding `--m × 14` top, 7% sides, `--m × 16` bottom. The head stacks into one column.
- h2 `--m × 11.5`; paragraph `max(13px, --m × 3)`.
- Cards: 2 equal columns, column gap `--m × 6`, row gap `--m × 12`. Image box `--m × 30` high, bowls `--m × 34` wide. h3 `--m × 3.7`, letter-spacing .16em. Caption `max(11px, --m × 2.6)`.
- Plum corners `--m × 40` wide.

**Phones only (`max-width: 760px`)**
- The arrows are hidden; thumbnails and swipe remain.
- The slide paragraph is clamped to 4 lines.
- Use fewer petals: 12 in the hero, 5 in the slider.

---

## 11. Reduced motion
With `prefers-reduced-motion: reduce`:
- The intro skips straight to the hero; endIntro still runs the hero zoom and letter entrance once, and the hero switches to slide 1 after 600 ms with no dissolve.
- Slide changes cut instantly, with no sweep and no entrance animations.
- The autoplay is off.
- `.rv` elements are shown without the reveal.

---

## 12. Acceptance checklist
- On load, the walk video plays at 2.5× (about 4 s) and ends close on a matcha bowl. It then zooms out with soft edges while the hero zooms out from 1.4×, and its bowl lands exactly on the hero's matcha bowl. No other tea ever shows in the hero. CHAVERSE's letters rise and unblur one by one, then the tagline appears.
- About 1.5 s later, or at the first wheel flick, swipe or arrow key, the hero dissolves **in place** into slide 1 (no page scroll), and Uji Matcha's text types in with the ingredients popping and two gold rings rippling.
- Next, Prev, a thumbnail, a 60 px drag, the arrow keys and a wheel flick each trigger exactly one ink sweep. The translucent streaky ink travels from left to right with the new tea visible through it. It holds 60 fps and never flashes black.
- Rapid clicks queue one step and never skip a sweep half-way. Steps are at least 1.25 s apart.
- Dark teas (2, 3, 6) switch the nav and the text to cream; light teas use ink-brown text.
- On tea 06, a wheel flick down snaps to the menu. On tea 01, a flick up dissolves back to the hero in place. From the menu, scrolling up returns to the slider.
- Autoplay advances every 4.2 s only while the slider fills the screen and the hero is gone.
- The menu headline, paragraph and cards reveal on scroll, the cards in pairs with a 140 ms stagger, and the plum branches fade into the bottom corners.
- At 768×1024 and 390×844 the layout follows section 10, with no horizontal scroll and no cut-off controls.
- No real brand names appear anywhere.