# The Wishing Tree / Glass Toys: a glass ornament shop in 3D

## 1. Overview

Build a single HTML page titled "The Wishing Tree": a black, snowy one-page shop, "Glass Toys", for three glass Christmas ornaments. First screen: a ray-traced glass Christmas tree (three scalloped tiers, yellow star, rainbow dispersion) turning in falling snow that settles on it and slides off; the cursor is a red mitten trailing gold dust. Scrolling drives a film on one sticky full-screen stage: the tree flies up to the lens and away; Ruby Snowflake, Candy Cane and Glass Mandarin each tumble in, turn in 3D in front of a giant title, pass close-ups and rest beside a card (specs, price, Buy); then a three-tile catalogue with quantity controls, an order form with a coloured aura round the screen edges (demo: nothing is sent), a footer, and a floating "Your order" pill. One ES module, three.js with custom shaders; a non-3D fallback; a quality system that adapts to the device. html lang "en".

## 2. Assets and libraries

| # | What | URL / value |
|---|---|---|
| 1 | Tree still (first paint, fallback). 860x800, black ground, tree leaning right, snow on tiers, yellow star | https://motionsites-ai.github.io/glass-ornaments/assets/tree.webp |
| 2 | Snowflake still, 760x760, transparent: dark ruby six-armed branched snowflake, gold specks, gold toothed cap with ring | https://motionsites-ai.github.io/glass-ornaments/assets/snowflake.webp |
| 3 | Candy cane still, 760x760, transparent: glossy red and pearl spiral, gold glitter lines, hook to the left, gold cap with ring | https://motionsites-ai.github.io/glass-ornaments/assets/candy-cane.webp |
| 4 | Mandarin still, 760x760, transparent: ball of clear ruby segments, gold specks, fibres on cut faces, one segment loose in front, gold cap with ring | https://motionsites-ai.github.io/glass-ornaments/assets/mandarin.webp |
| 5 | Turning-tree fallback clip (H.264, 640x592, 24 fps, 31 s = one full turn, no sound) | https://motionsites-ai.github.io/glass-ornaments/assets/tree-turning.mp4 |
| 6 | Snowflake model (binary, 354,132 bytes) | https://motionsites-ai.github.io/glass-ornaments/assets/snowflake.bin |
| 7 | Mandarin segment model (binary, 85,620 bytes) | https://motionsites-ai.github.io/glass-ornaments/assets/mandarin-segment.bin |
| 8 | three.js 0.188.0, import map entry "three" | https://unpkg.com/three@0.188.0/build/three.module.js |
| 9 | three.js addons, import map entry "three/addons/" (used: postprocessing/Pass.js, FullScreenQuad) | https://unpkg.com/three@0.188.0/examples/jsm/ |

Fonts (both on Google Fonts; embed latin subsets): Manrope variable (family name "Manrope Variable", weights 400 to 800 used) and Great Vibes 400.

Cursor images (embed as data URIs): four PNGs, 52x52 and 104x104 (2x). "mitten": a cartoon red mitten, dark outline, white cuff at lower right, thumb left, white snowflake on the palm, pointing up-left. "mitten-star": the same with a yellow four-pointed sparkle at its tip. Hotspot 20 6.

Binary model layout (little-endian): two unsigned 32-bit integers (vertex count, index count); one 32-bit float "scale"; from byte 12, count×4 signed 16-bit values (x, y, z, unused; position = value / 32767×scale, decoded to floats); from byte 12 + count×8, count×4 signed 8-bit values (normal x, y, z, unused; a normalized attribute, stride 4); from byte 12 + count×12, unsigned 16-bit indices. Contents: a flat six-armed branched snowflake (x, y within 1.44, z within 0.24); one 40° wedge of a unit ball squashed to 0.88 in y, skin towards +z.

## 3. Design tokens

- Page: background #000, text #fff, base font 500 16px/1.55 Manrope Variable; all elements box-sizing border-box, margin 0; body overflow-x clip, touch-action pan-y pinch-zoom, no tap highlight. Smooth scrolling only when reduced motion is not requested.
- Colours: accent green #30fe68; button hover #7dffa1; button text #04140a; disabled button #26302b with text #93a099; body copy grey #d3d8d5; spec label grey #c3c8c5; invalid red #ff8576; bag pill white with #04140a text. Glow embers: snowflake #a3121a, cane #9a5a1c, mandarin #c23a10.
- ".display" headline: weight 800, size var(--big) = min(3.1vw, 5.2vh), line-height 0.96, letter-spacing -0.05em, word-spacing 0.08em; each direct span is a block, nowrap.
- ".lead" (small green line above): #30fe68, size max(0.32em, 14px), weight 700, line-height 1.5, letter-spacing -0.03em, word-spacing 0. ".green" is #30fe68.
- ".initial" (one handwritten capital): inline-block, Great Vibes 400 at 1.5em, line-height 0, letter-spacing 0, margin 0 0.03em 0 0.05em.
- Button ".go": min-width 150px, padding 15px 30px, no border, radius 30px, background #30fe68, text #04140a, 700 17px Manrope.
- Focus ring: 2px solid #30fe68, offset 2px. Inputs use the text cursor; html/body use the mitten cursor; links, buttons use the mitten-star cursor (disabled button inherits).
- Root custom property --pace: 1 (0.62 on tall screens).

## 4. Page structure

Order inside body:

1. div "glow": fixed, inset 0, no pointer events. Opacity = --glow×0.95. Background: radial gradient, ellipse 60vw×62vh at (--gx default 50%, --gy default 62%), from the ember colour, to a 30% ember / 70% black mix at 45%, to transparent at 100%. A data attribute "toy" selects the ember.
2. img "first" (asset 1, alt empty, preloaded, high priority): fixed, left 49.8%, top 42%, centred with translate -50% -50%, width 86vh; opacity and visibility transition 0.6s. Hidden once the root has class "ready", "flat" or "moved" (set on the first scroll).
3. canvas "scene": fixed, inset 0, 100vw×100vh, role img, label "A glass Christmas tree turning in the snow".
4. main > div "show" (relative, very tall) > div "stage" (sticky, top 0, height 100vh, overflow hidden) containing, in order:
   - header "hero" (absolute, inset 0) with h1 ".display.intro" (absolute, left 0, right 0, bottom 5vh, centred, no pointer events; aria-label "Online store. Glass toys for your Tree"). Three lines: "Online store" (lead), "Glass toys." (green), "for your Tree" in white with the T as ".initial".
   - Three ".giant.display" titles (aria-hidden): absolute at 50% / 50%, --big min(15vw, 27vh), centred, nowrap, line-height 0.95, opacity 0. Two lines each: "Ruby" / "Snowflake", "Candy" / "Cane", "Glass" / "Mandarin"; the first letter of the second line is ".initial". White.
   - canvas "toys" (absolute, fills the stage; role img, label "The ornaments turning as you scroll"). It sits after the giants, so ornaments pass in front of the titles.
   - ul "shelf" (label "Catalogue"), form "checkout" (label "Your order"), footer.
   - Three article ".card" elements (after the footer).
   - Inside "show" but outside the stage: five empty absolutely positioned anchors (see section 5).
5. a "bag" (href #order, hidden attribute initially).
6. canvas "dust" appended to body by script (fixed, inset 0, z-index 5, no pointer events, aria-hidden).

Card: absolute, top 50%, left 57vw; even cards (the Candy Cane) left 9vw; hidden by default. Content: h2 ".display" with --big min(4vw, 7vh): lead line then name with handwritten initial; a paragraph (max-width 25em, margin-top 24px, 15px, weight 400, #d3d8d5); a definition list (max-width min(375px, 36vw), margin-top 22px; each row flex space-between, padding 5px 0, 15px weight 500, term in #c3c8c5); ".buy" row (flex, centred, gap 26px, margin-top 30px): price in strong (34px, 800, letter-spacing -0.04em) and a ".go" button "Buy".

Ornament data (texts verbatim):

| id | Lead | Name (initial) | Price | Card text | Catalogue text | Size | Finish | Cap |
|---|---|---|---|---|---|---|---|---|
| snowflake | Ornament one | Ruby Snowflake (S) | $28 | Six arms of deep red glass with gold dust caught inside. Turn it to the window and the edges light up first. | Six arms of deep red glass with gold dust inside. | 11 cm | Clear ruby, gold dust | Gold, with a loop |
| cane | Ornament two | Candy Cane (C) | $24 | Ruby and pearl wound around each other, with a line of gold glitter along every turn. Looks sweet, hangs all winter. | Ruby and pearl, with gold glitter along every turn. | 14 cm | Ruby, pearl, gold glitter | Gold, with a loop |
| mandarin | Ornament three | Glass Mandarin (M) | $32 | A peeled mandarin, the smell of every New Year morning, with one segment already coming loose. Nobody can resist it. | Peeled, shining, one segment already coming loose. | 9 cm | Clear ruby, gold dust | Gold, with a loop |

Spec row labels are "Size", "Finish", "Cap".

Shelf: absolute, inset 0, grid of 3 columns each minmax(0, 400px), gap 40px, centred both ways, padding 0 48px, hidden by default. Each li ".tile" (flex column, centred text): a square canvas (width min(100% + 40px, 58vh), margin 0 -20px, aria-hidden); h3 with the plain full name (margin-top 1vh, size min(2.7vw, 4.8vh), 800, line-height 1.1, letter-spacing -0.05em); p with the catalogue text (max-width 21em, balanced wrapping, min-height 3em, margin-top 10px, 15px/1.5, weight 400, #d3d8d5); ".foot" (flex, centred, gap 24px, margin-top 2.2vh, height 54px) with the price (38px, 800, -0.05em), a ".go" button "Buy" (min-width 130px), and a ".count" group (label "<name>, quantity"; display none until the tile has class "picked", when the Buy button hides instead): a "−" button (label "One less"), an output with the count (min-width 30px, 20px, 800), a "+" button (label "One more"); these two buttons are 46x54px, no background, green, 700 26px, white on hover.

Order form: absolute, inset 5.5vh 8vw auto, centred text, hidden by default. h2 ".display" "Your Order" (O is ".initial"; --big min(4.4vw, 7.6vh)). Then p ".picked-line" (margin-top 1.6vh, 16px, #d3d8d5): a live-region span with the order lines and a link "Change" to #catalogue (margin-left 8px, green, 700, underline offset 4px). Then four label ".line" rows, each with a small floating caption span and a required input: "Your name" (name "name", autocomplete name), "Email" (type email, autocomplete email), "City" (autocomplete address-level2), "Address" (autocomplete street-address); placeholder equals the caption. Inputs: block, width 100%, height 13.4vh, padding 1.8vh 0 0, no border, radius or outline, transparent, white text, green caret, centred, font 800 min(5.6vw, 9.6vh)/1.15, letter-spacing -0.055em. Placeholder white at opacity 0.26 (0.45 on hover, 0.12 on focus; 0.2s transition). Caption: absolute, top 0.3vh, full width, green, 14px, 700, line-height 1, -0.02em, opacity 0, becoming 1 (0.2s) once the input has content. User-invalid input: text #ff8576, placeholder #ff8576 at 0.6. First line margin-top 1.5vh. Then ".send" (margin-top 1.8vh): submit ".go" (min-width 240px) "Place the order", and status p "said" (role status, min-height 21px, margin-top 8px, 14px, #d3d8d5).

Footer: absolute, left 48px, right 48px, bottom 3vh, flex space-between, 14px, 600, hidden by default. Left: "Glass Toys, 2026". Right nav (gap 28px, white links without underline, green on hover): "Toys" (#snowflake), "Catalogue" (#catalogue), "Back to the tree" (#show).

Bag pill: fixed, z-index 2, right 28px, bottom 24px, padding 13px 22px, radius 26px, white, text #04140a weight 700, no underline. Not displayed when hidden or with class "there".

## 5. Scroll film

Constants, in screens of scrolling: OPENING 2.4 (tree leaves), LENGTH 4 (per ornament), REST 0.9 (where in its part an ornament rests), SHELF 4.4, FORM 1.3. Film = 2.4 + 3×4 = 14.4; total 20.1. Height of "show" = 20.1×100vh x --pace + 100vh. Anchors (top = value×100vh x --pace): snowflake 6.0, cane 10.0, mandarin 14.0, catalogue 14.4 + 4.4×0.76 = 17.744, order 20.1.

A frame loop runs only while "show" intersects the viewport, skipping frames under 9.5 ms apart; dt capped at 0.1 s. Goal = (minus the top of "show") / (stage height×pace; pace 0.62 if window width < height, else 1), clamped to 0..20.1. The shown position "at" eases after it: at += (goal - at)×(1 - e^(-7dt)); it jumps on the first frame, under reduced motion, or when over 5 screens away. Pointer offsets mx, my (position / window size - 0.5) are smoothed likewise at rate 4 into sx, sy. ramp(p, a, b) is a smoothstep.

Opening (away = min(at / 2.4, 1)): the tree gets gone = max(away - 0.03, 0) / 0.97. Headline opacity = 1 - ramp(away, 0.04, 0.24), shifted up by 90px×ramp(away, 0.04, 0.3); the hero is hidden at away = 1.

Ornament part: way = (at - 2.4) / 4; index i = floor, p = fraction. The toys canvas is visible only here. Before or after it: glow 0, snow defocus 0, giants and cards hidden; when at < 1.2 or past the shelf, the toy renderer releases its large buffers (4x4).

Keyframes: each row is [moment, x, y, nearness z, turn about x, y, z in radians]; side is -1 for snowflake and mandarin, +1 for cane; near is 0.7, 0.25, 0.7.

| moment | x | y | z | rx | ry | rz |
|---|---|---|---|---|---|---|
| 0 | 0.6 side | -3.6 | -5 | 1.5 | -4.2 | 1.1 |
| 0.17 | 0 | 0 | 0 | 0.25 | -1.0 | 0.18 |
| 0.36 | 0 | 0 | 0.5 | -0.12 | 2.5 | -0.12 |
| 0.53 | first close-up (below) | | | | | |
| 0.67 | second close-up (below) | | | | | |
| 0.83 | 1.12 side | -0.12 | near | 0.06 | 6.283 - 0.3 side | -0.05 side |
| 0.955 | 1.12 side | -0.12 | near | 0.06 | 6.283 - 0.18 side | -0.05 side |
| 1 | 0.9 side | 3.9 | -1.5 | -1.1 | 7.6 | 0.5 side |

Close-ups [x, y, z, rx, ry, rz]: snowflake 0, -1.12, 4.4, 0.55, 5.5, 0.2 then -0.5, 0.35, 4.7, -0.35, 6.7, -0.5; cane -0.05, -0.95, 4.2, 0.4, 5.3, 0.35 then -0.35, 0.75, 4.5, -0.25, 6.9, 0.45; mandarin 0, -0.72, 4.1, 0.6, 5.4, -0.15 then -0.1, 0.3, 4.2, 0.15, 6.6, 0.3.

Interpolation: cubic Hermite between neighbouring frames with monotone tangents: the tangent at a frame is the harmonic mean 2ab/(a+b) of the two adjacent slopes, or 0 if they differ in sign or at either end, so the path never overshoots.

Per frame: rest = ramp(p, 0.76, 0.86); sway = sin(ms / 1500)×0.13 (0 under reduced motion). The toy is placed at [x, y, z] with rotation [rx + sy×0.3, ry + sx×0.5 + sway×rest, rz]. Snow defocus = ramp(z, 0.4, 3.6). Glow: toy id set; --glow = ramp(p, 0.02, 0.2)×(1 - ramp(p, 0.95, 1)); --gx = 50% + (x / 3.4)×50%; --gy 62% (tall: 62 - 32×rest). Giant title of the current toy: opacity ramp(p, 0.06, 0.16)×(1 - ramp(p, 0.4, 0.5)), transform translate(-50%, -50%) scale(0.92 + 0.22p). Card: opacity ramp(p, 0.79, 0.86)×(1 - ramp(p, 0.95, 0.98)), translateY(-50% + (1 - opacity)×60px); visible above 0.01.

Tall screens (width < height): the frames are bent with k = max(1, 0.888 / aspect) and f = max(k, 1.98): frames with moment between 0.8 and 0.99 become x=0, y 0.84f, z 7.9 - 7.9f/k (the toy rests above its words); all others get x times 0.6, and y times 1.05k where |y| > 3.

Shelf (p = (at - 14.4) / 4.4, active while 0 < p < 1; the bag gets class "low" then): tile i has start = 0.02 + 0.2i; come = 1 - (1 - clamp((p - start) / 0.22))^3; go = ramp(p, 0.85 + 0.02i, 0.96 + 0.02i). Tile: translateY(-118vh×go), opacity 1 - 0.6 go. Its canvas: translateY((1 - come)×115vh) rotate((1 - come)×40deg×m), m = -1, 0.6, 1 for tiles 0, 1, 2. The k-th of its three text blocks (name, text, foot): on = ramp(p, start + 0.13 + 0.03k, start + 0.22 + 0.03k); opacity on, translateY((1 - on)×44px), blur((1 - on)×10px), hidden below 0.01. Each tile picture is the 3D toy drawn square at 26 degree field of view with turn = 0.1 + sin(ms / 1800 + 2i)×0.5 + 0.7 sx + (come - 1)×5 and lean 0.06 + 0.35 sy, no lens blur, copied into the tile's 2D canvas. At qualities with "every" above 1, settled tiles redraw one frame in three.

Form (p = (at - 18.8) / 1.3): form and footer visible when p > 0; bag gets class "there"; aura strength = ramp(p, 0.1, 0.9); footer opacity ramp(p, 0.65, 1). Each of the form's seven children (index i): e = ramp(p, 0.02 + 0.07i, 0.45 + 0.07i); opacity e, translateY((1 - e)×45vh).

The model files are fetched at start; toy shaders compile asynchronously, one toy at a time, only after 350 ms without scrolling.

## 6. Tree scene and glass renderer

Scene canvas: transparent WebGL2 renderer, high-performance, no auto clear. Camera: perspective, field of view 30, near 0.1, far 60, at (0, -3.3, 17.4) looking at the origin (low, looking slightly up). A copy without zoom draws the falling snow.

LOOK settings: secondsPerTurn 31; tree size 106 (percent zoom), up 2 (percent of screen height above the middle), right 0, tilt 10° to the right; light 1.13 and glare 1.94 (both² before use); lampAngle 18°; warmth 0.05; rainbow 1.17; crisp 0.75; snow 660 flakes, snowLater 230; snowSize 0.8; snowSpeed 0.97.

Tree body: a surface of revolution with poles, 300 rows by 468 columns (x 0.62 on coarse-pointer devices). Profile: centripetal Catmull-Rom curve through [radius, y, scallop weight, tier]: [0, 3.44, 0, 0], [0.07, 3.42, 0, 0], [0.12, 3.3, 0, 0], [0.42, 2.78, 0.04, 0], [0.86, 2.24, 0.12, 0], [1.2, 1.98, 0.3, 0], [1.46, 1.84, 0.9, 0], [1.58, 1.68, 1, 0], [1.47, 1.53, 1, 0], [1.26, 1.54, 0.7, 0], [1.04, 1.62, 0.2, 0], [0.92, 1.6, 0, 0], [0.95, 1.46, 0, 1], [1.27, 1.06, 0.05, 1], [1.76, 0.6, 0.14, 1], [2.12, 0.4, 0.3, 1], [2.4, 0.27, 0.9, 1], [2.53, 0.11, 1, 1], [2.41, -0.05, 1, 1], [2.18, -0.04, 0.7, 1], [1.88, 0.06, 0.2, 1], [1.66, 0.04, 0, 1], [1.68, -0.12, 0, 2], [2.02, -0.56, 0.05, 2], [2.5, -0.98, 0.16, 2], [2.9, -1.17, 0.35, 2], [3.23, -1.29, 0.9, 2], [3.38, -1.45, 1, 2], [3.24, -1.6, 1, 2], [2.94, -1.58, 0.7, 2], [2.4, -1.44, 0.2, 2], [1.5, -1.27, 0, 2], [0.8, -1.21, 0, 2], [0.3, -1.19, 0, 2], [0, -1.185, 0, 2]. The weight is smoothstep-interpolated between neighbours. Tier rims: tier 0: 10 lobes, phase 0, core radius 1.12, core y 1.72; tier 1: 12 lobes, phase 0.2, core 2.02, 0.14; tier 2: 13 lobes, phase 0, core 2.8, -1.4. For angle a = -2 pi u: c = cos((a + phase)×lobes / 2); lobe = sqrt(0.975 c² + 0.025); gap = weight×(1 - lobe); radius = core r + (r - core r)×(1 - 0.42 gap); y = core y + (y - core y)×(1 - gap×(0.75 above the core, 1.5 below)); point = (sin a×radius, y, cos a×radius). Normals welded along the seam; poles straight up and down.

Star: 80 rows by 160 columns (x 0.7 on phones), R 0.37: for a = 2 pi u and phi = pi t, edge = R (1 + 0.24 cos 5a + 0.05 cos 10a), s = (sin phi)^0.8, point = (sin a×edge×s, cos a×edge×s, 0.21 cos phi). It sits at y 3.72 in the tree group.

Hierarchy: stand (leans: rotation z -10°) > tree group (y -0.4, spins about y) > body and star. Body glass: refractive indices 1.4 / 1.47 / 1.56 for red / green / blue, fan 1.7, tint (0.9, 1, 0.98), absorb 0.25, clarity 1. Star: indices 1.44 / 1.47 / 1.5, tint (0.95, 1, 0.1), glow (0.72, 0.8, 0), absorb 1.5, clarity 0.25, sheen 1.6, fan 1.

Per part, precomputed textures: position and normal of every grid vertex (float, or half float where float filtering is missing; linear, columns wrap), and a "layer map" of columns×BINS (512; 320 for the lighter body): per direction and height bin along the axis (y for the body, z for the star), up to three radii where a line outwards crosses the surface (inner, gap, outer) and the grid row of each. A point is solid if its radius is below the inner value or between the gap and outer ones.

Passes, at the glass resolution:

1. Surface: both meshes into two float targets with depth: local position plus part id (1 body, 2 star), and local normal. The camera is offset by a sub-pixel jitter: Halton bases 2 and 3 minus 0.5, index (count mod 16) + 1.
2. Trace (half-width target, three half-float outputs): every other pixel in a chequerboard whose phase is (count + floor(count / 16)) mod 2. View ray in local space; a normal facing away is tilted to a dot product of -0.02. Refract into the glass three times with 1/index. March the green ray from 0.05 in steps of 0.075 growing to 0.147 (at most 60) while solid; bisect 5 times. Take the map crossing nearest in radius, then refine onto the exact surface with 4 Newton steps (accepted within 0.03 of the ray). Red and blue take 2 Newton steps from the same cell, else use the green exit normal. Each ray leaves by a refraction that never mirrors: normalize(eta×i - (eta×c + sqrt(max(1 - eta² (1 - c²), 0)))×n), c = n dot i. Outputs: exit direction and path length per colour.
3. Shade: untraced pixels average the opposite pair of traced neighbours whose green directions agree best (only one of them if they differ by over 0.5). Directions go into the stand's frame: the lamps lean with the stand, only the spin moves the tree among them. Red and blue are pushed away from green by fan×rainbow. Fifteen spectral bands, t from 0 to 1: direction is the quadratic through red, green, blue at t = 0, 0.5, 1; band weights are Gaussians of width 0.17 centred at 0.14 (red, plus 0.18 of a Gaussian at 1.0 width 0.10), 0.48 (green), 0.84 (blue); normalise. Where the rays diverge (smoothstep 0.1 to 0.6 of the smaller dot product) fall back to the three plain samples. Multiply by light; tint by mix((0.84, 1, 1.22), (1.32, 1, 0.5), warmth). Add a green-grey body (0.007, 0.017, 0.015)×h²×min(light, 1.5), h = 0.55 + 0.45 sin(7 dy + 5 dx + 1) per colour. Multiply by clarity and by exp(-absorb×path×(1 - tint))×mix(1, tint, 0.5). Fresnel (Schlick, from the green index) mixes in surface reflections of the "glints" lamps times glare; add glow×(0.55 + 0.45 facing); add sheen×glare×one lamp at (0.1, 0.12, 1), size (0.16, 0.3), softness 0.16, roll 0.3. Tone: 1 - exp(-1.25 colour), then saturation 1.4 about luminance.
   - Lamps are soft rectangles on the unit sphere (direction, half-size, softness, roll); softness×mix(1.3, 0.3, crisp), widened per pixel by min(mix(1.2, 0.45, crisp)×ray change, 0.8) for refraction and min(2×normal change, 0.4) for reflection. The studio is turned about y by lampAngle.
   - Studio lamps (strength, direction, half-size, softness, roll): 3.4, (0, 0.52 + 0.55×mix(0.5, t, min(rainbow, 1.5)), -1), (0.55, 0.17), 0.13, 0; 2.2, (0, 0.13, -1), (0.40, 0.008), 0.035, 0; 1.4, (-0.55, 0.30, -1), (0.12, 0.02), 0.06, 0.35; 1.4, (0.55, 0.27, -1), (0.12, 0.02), 0.06, -0.35; 1.9, (0, -0.98, -1), (0.42, 0.01), 0.07, 0; 1.6, (-1, 0.1, -0.55), (0.04, 0.4), 0.07, 0.2; 1.6, (1, 0.15, -0.4), (0.04, 0.4), 0.07, -0.2; 1.2, (0.12, -0.22, -1), (0.10, 0.015), 0.05, 0.1.
   - Glints: 7, (0.28, 1, 0.12), (0.10, 0.05), 0.07, 0; 14, (0.32, 0.12, 1), (0.05, 0.32), 0.02, 0.06; 5, (-0.7, 0.75, 0.6), (0.4, 0.03), 0.03, 0.1; 2, (1, 0.3, 0.2), (0.05, 0.6), 0.05, 0; 2, (-1, 0.3, 0.2), (0.05, 0.6), 0.05, 0.
4. Settle (two history targets, swapped): the history is reprojected per part with this and the previous frame's matrices, read with a Catmull-Rom filter and clamped to the 3x3 neighbourhood mean ±1.25 standard deviations; the new frame is clamped to ±1.6. Blend = max(1 / (count + 1), min(0.12 + 9×motion, 0.75)), motion being the change of pose (angle + whirl + 6 gone) since the last render. When nothing moves (fixed angle, not scrolled): a plain running average without clamping, stopping after 32 frames.
5. Present to screen: sharpening (centre×4 minus four neighbours, x 0.3×crisp, clamped to 0.85×local minimum and min(1.1×local maximum, 1)), optional lens blur, sRGB encoding, premultiplied alpha. A camera view offset raises the picture by 2% of the height (8% on upright screens and on landscape ones under 520px high).

The tree is redrawn every frame while flying, else every n-th (quality "every"); the loop skips frames under 9.5 ms apart. Spin per frame = step / 31×2 pi, step = min(dt, 0.1) (×0.6 under reduced motion). After the 2nd rendered frame the root gets class "ready"; after the 12th the blur is warmed once.

Flight (gone 0..1; ease(t, a, b) is a smoothstep): near = ease(gone, 0, 0.62); rise = ease(gone, 0.46, 1)×min(1, 0.4 + 0.6 gone). Camera zoom = 1.06×(0.86 on short landscape)×(fit + (1 - fit)×near), fit = min(1, 1.13×width / height). Stand position = (unit vector towards the camera)×9.4 near + (camera up)×(-1.5 ease(gone, 0.1, 0.5) + 8.3 rise). Stand rotation: x = 0.16 near - 0.3 rise, z = -10°×(1 + 0.9 rise). Extra spin whirl = 2.4 pi×ease(gone, 0, 1). Lens: aperture = 0.42×ease(gone, 0.06, 0.5); focus on the glass at screen centre: camera distance minus the stand's advance, minus the axis component at the tree height seen there (clamped -1.6 to 3.4), minus the radius there, 0.7×(3.44 - height)×0.68; minimum 1.5. Snow defocus from the tree = ease(gone, 0.1, 0.45)×(1 - ease(gone, 0.8, 1)); the snow uses the larger of this and the toy value. Settled snow fades with veil = 1 - ease(gone, 0.86, 1). Flake count = 660 + (230 - 660)×ease(gone, 0, 1). At gone = 1 nothing but falling snow is drawn and the glass buffers shrink to 8x8.

Lens blur (shared by tree and toys): radius for distance z = min(aperture×|z - focus| / (z×focus), 0.058) picture heights. Steps: a half-size copy with mipmaps (colour capped at 5); a tile map 36 rows high with the widest blur nearby; a half-size gather of "taps" samples on a golden-angle spiral (2.39996323 rad, radius sqrt((i + 0.5) / n)×R) from a mip level matching the sample spacing, where farther samples are limited to the pixel's own blur and brighter ones weigh more (1 + 1.2×min(mean, 3)). The result fades in between blur 0.0007 and 0.0034.

## 7. Snow

Falling snow: one instanced quad mesh, pool 3000, drawn twice per frame: flakes farther than the camera distance (about 17.7) before the tree, nearer ones after it. Four random seeds per flake; the depth seed is i×0.61803398875 mod 1. Distance = (mix(3^2.3, 42^2.3, seed))^(1/2.3). Size: s = fract(57.31 w), pulled to 0.95 nearer than 6 to 11 units; radius = mix(0.018, 0.13, s³)×0.8. Each flake owns a column of the view at its depth: half-height = distance×tan(15°) + 2 radius; y = halfH - mod(seed.y×2 halfH + time×fall, 2 halfH), fall between 0.75 and 1.25; x = (2 seed.x - 1)×halfW + 0.35 sin(0.5 time×fall + 40 w) + 0.1 sin(1.3 time + 50 seed.x). Time starts at 30 and advances by step×0.97. Never under 1.1 pixels wide (fainter instead). Blur = max(clamp((9.5 - distance) / 6), defocus); defocus also enlarges by 1 + 1.7 defocus, dims by 1 - 0.6 defocus and hides flakes beyond 12 to 24 units. Fragment: a ragged clump: an ellipse (radius 0.56) united with four random crumbs at distance 0.5 (radii 0.12 to 0.38), edge eroded by value noise, softness 0.05 to 0.42 by blur, slow rotation, colour (0.96, 0.98, 1.0)×noise shade (0.5 to 1), premultiplied alpha, no depth test.

Settled snow: pool 2600, the same clump shader, hidden where glass is nearer (surface texture, tolerance 0.06), 45% whiter, darker underneath. Landing places: body vertices open to the sky (normal y at least 0.4, radius at least 0.12, no wider tier above), picked by area. A drift value, sin(3.1x + 2.3y)×sin(2.9z - 1.7y + 1.3)×0.5 + sin(6.3(x + z) + 5.1y)×0.25, leaves bare glass where it is below -0.12 + random×0.2. 60 landings per second; 450 clumps lie on the tree at start. A clump falls at speed 1.5 from just above the picture, aimed at where its spot will have turned to; 10% are visible in the air, the rest appear on landing and grow at 0.7 of full size per second. Size = 0.052 + 0.095×random^1.6; it sits 0.45×size above the surface. It holds while the world normal's y stays above its limit, 0.76 + 0.12 drift + random×0.03 (and must land with y at least limit + 0.05). Once the turn brings it to the steep side of the leaning tree it leaves: speed 0.15 outwards, gravity 3.2, terminal 3.4; where it would enter the hull it is pushed back out and slowed, so it rolls over the tiers below; below the picture it is recycled. Out of focus, clumps widen by 0.8 of the lens blur and thin.

Mitten sweep: on pointer movement (touch only while pressed), along the path since the last frame in up to 12 steps, every lying clump within 6.5% of the screen height of the pointer is knocked off: sideways with the stroke (movement×0.0224, clamped to 3.2, x 0.35 to 1.15, plus a random 0.7 either way), upwards 0.2 to 1.8 plus 0.6 of the clamped vertical stroke, and 0.5 to 1.4 towards the viewer; then it falls as above.

## 8. Ornaments

Toy renderer on the stage canvas: transparent, no antialias, ACES filmic tone mapping, exposure 1.15. Camera field of view 26 (tall screens: 2 atan(tan 13°×max(1, 0.888 / aspect))), near 0.1, far 30, at z 7.9. One white directional light, intensity 2.2, at (-2, 3, 4). Environment: PMREM (blur 0.015) of a room, background #070203, six emissive panels facing the origin [width, height, x, y, z, colour, power]: [3, 7, -6, 3, 4, #ffffff, 9], [1, 8, 6.5, 1, 3, #ffffff, 12], [7, 1.2, 0, 8, 1, #fff1e0, 11], [1.2, 7, -5, 0, -6, #ffd9c8, 9], [1.2, 7, 5, 1, -6, #ffd9c8, 9], [6, 1, 0, -7, 2, #ff5a3c, 3]. The scene renders to a 4x multisampled half-float target with depth texture; the lens then applies the blur of section 6, tone mapping, and 14 out-of-focus fairy-light discs behind the toy (hashed positions moving with drift, radius 0.05 to 0.15×swell, soft edge, the toy's warm colour mixed towards (1, 0.82, 0.55) or (1, 0.2, 0.1), strength×lights).

Per frame with close = clamp(z / 4): aperture 0.28 + 0.75 close²; lights 0.14 + 0.5 close²; swell 0.8 + 0.75 close; drift 0.5 ry + 0.25 y; seed = toy index. Focus = 7.9 - (z + axis.z×along + FRONT x (1 - (along / 1.4)^2)^3 + NEARER), along = clamp(-y / axis.y, ±1.4), axis = the toy's up vector. FRONT: 0.12, 0, 0.45; NEARER: 0.06, 0.33, 0.06; warm colours #ff3a30, #ffa238, #ff6420 (snowflake, cane, mandarin).

Ruby glass (physical material, colour #26010a, roughness 0.05, clearcoat 1, clearcoat roughness 0.03, ior 1.6) with added light: the environment along a ray refracted with ratio 0.66 (mip 2,×0.35) and a second bent ray (mip 1,×0.5), absorbed by exp(-density×(0.9, 4.6, 4.2))×0.36, density 0.35 to 1 by facing; a red edge glow (1, 0.09, 0.05)×(1 - facing)^2.4×0.85 plus (0.035, 0, 0.002); gold dust (1, 0.68, 0.3)×1.3: three layers of a cell grid in object space (scale 11, a speck in 28% of cells, deeper layers shifting with the refracted ray). The mandarin variant adds radial fibres on the flat sides of each segment.

Candy material (white, roughness 0.16, clearcoat 1, clearcoat roughness 0.04): with wrap coordinates (around 0..1, length s), t = fract(2×around + 0.92 s); red where t < 0.5: (0.42, 0.004, 0.018); pearl elsewhere (0.86, 0.74, 0.6); faint brush pattern; gold glitter lines of half-width 0.035 on every border, (0.95, 0.6, 0.22)×(0.35 + grain), roughness 0.45, metalness 0.95 (else 0.12); rim light and sparkling grains.

Cap: gold (#e9b45c, metalness 1, roughness 0.24, double-sided, crumpled by a sine normal perturbation of 0.22 at scale 34): a lathe (96 segments) through [radius, y]: [0, 0.2], [0.16, 0.2], [0.19, 0.185], [0.2, 0.16], [0.2, 0.05], [0.215, 0.03], [0.205, 0], [0.215, -0.09], [0.235, -0.16], with the skirt below y -0.05 cut into ten teeth (|sin(5 angle)|); a ring: torus radius 0.17, tube 0.02, at y 0.36.

- Ruby Snowflake: the snowflake model in ruby; cap scale 0.82 at y 1.36; group y -0.16.
- Candy Cane: a tube of radius 0.24 along a path: straight 1.95 up at x = 0.52, a half circle of radius 0.52 over the top, then 0.28 straight down at x = -0.52; 220 rings×56 sides, rounded ends, rings closer at the ends; cap scale 0.95 at y 0.85 above the bend; group y 0.42, rotation z -0.2.
- Glass Mandarin: nine copies of the segment model (pulp ruby) each turned 40° about y and pushed out 0.03; segment 0: turn -0.15, opened 0.42 rad, out 0.42, down 0.34, scale 0.8; segment 8: turn -0.28, opened 0.3, out 0.4, down 0.05, scale 0.94; cap scale 1.05 at y 1.0; group y -0.12.

## 9. Shop, basket, form

- Basket: a count per ornament id, each clamped to 0..20, stored in localStorage under "basket-1" as JSON after every change (storage failures ignored) and restored on load (integers only).
- Card "Buy" adds one; the button reads "Added", then after 1200 ms "Buy one more". Catalogue "Buy" and "+" add one, "−" removes one; a tile with a count above 0 shows the counter in place of Buy.
- Order line: "<Full name> × <count>" joined by ", ", or "Nothing here yet."
- Bag pill: hidden when empty; text "Your order: <pieces> for $<sum>"; links to #order; moves clear of the catalogue buttons there (class "low") and disappears on the form.
- Submit button: disabled and "Place the order" when empty; otherwise "Order for $<sum>".
- Typing shrinks an input's font (up to 4 passes, by clientWidth / scrollWidth×0.985, minimum 24px) so long answers fit; refitted on resize. Any input or basket change clears the status.
- Submit (native validation of the four required fields) is prevented and the status says: "Everything is filled in correctly. This is a demo shop, so the order was not sent and nothing will be charged."

## 10. Cursor and aura

Dust canvas (2D, pixel ratio up to 2): on mouse or pen movement, up to 7 particles (distance / 13) along the path, offset (+8, +14), velocity 1.5×movement ±35; on pointer down, a burst of 16, random velocity up to 130. At most 220; none under reduced motion. Each: size 2 to 6.5 px, life 0.45 to 1.05 s, gravity 190 px/s², colour one of #ffd34d, #ffefb0, #ffffff, #ff5a4a; a four-pointed glint (inner radius 0.32 of the outer), shrinking to 40%, twinkling, fading at the end.

Aura (full-screen pass on the scene canvas after the snow, screen blending, only while strength > 0): inside = distance in CSS pixels to the nearest window edge; turn = angle around the centre / 2 pi. Colour = a looped palette of eight: (1, 0.07, 0.03), (1, 0.36, 0.02), (0.95, 0.85, 0.10), (0.06, 0.80, 0.16), (0.10, 0.80, 0.95), (0.07, 0.16, 1), (0.46, 0.06, 1), (0.95, 0.05, 0.55), sampled at turn - 0.055 time + 0.07 sin(2a + 0.31 time) + 0.045 sin(3a - 0.47 time). swell = 0.5 + 0.5 sin(2a - 0.62 time + 1.2 sin(a - 0.23 time)); ripple = 0.5 + 0.5 sin(3a + 0.41 time + 2); power = 0.28 + 0.95 swell² + 0.35 ripple×swell; reach = (20 + 32 swell + 11 ripple)×clamp(min side / 900, 0.7, 1.6) pixels; glow = 0.4 exp(-inside / (0.55 reach)) + 0.42 exp(-inside / (1.15 reach)); output 1 - exp(-colour×glow×power×1.35×strength); add 1/255 of noise against banding.

## 11. Quality and fallback

Levels 0 to 5: [canvas pixel ratio cap, glass megapixels, toy megapixels, blur taps, tree redraw every n frames] = [2, 2.6, 2.6, 64, 1], [1.5, 1.9, 1.8, 48, 1], [1.25, 1.4, 1.3, 40, 2], [1, 1.0, 0.95, 32, 2], [1, 0.7, 0.65, 26, 2], [0.8, 0.45, 0.45, 22, 3]. Glass resolution scale = min(max(devicePixelRatio, 1.5), 2, sqrt(budget / (w×h))), budget = megapixels×(0.62 while flying or on coarse pointers). Toy pixel ratio = min(devicePixelRatio, cap, sqrt(toy megapixels / (w×h))).

Starting level from the unmasked renderer string: 2 for intel, iris, uhd, mali, adreno, powervr, vega, radeon graphics; 4 for swiftshader, llvmpipe, basic render; at least 3 if device memory or cores are 4 or fewer; exactly 3 for intel, iris, uhd; at least falls + 3 after remembered context losses; at least 2 on coarse pointers. Then the median frame time of each 30 frames (or 1.5 s) is watched, skipping 60 frames at start, 20 after resize or visibility change, 12 after a level change. Median over 21 ms: one level down (two if over 45 ms). Median under 18 ms for more than 40 windows: one level up, at most twice (never after a remembered loss). A steady 31 to 35.5 ms seen twice is the screen's own 30 Hz limit: return to the level held before.

Context loss: on "webglcontextlost" the root gets class "fallen" (all canvases hidden); unless the tab is hidden, the count is stored in localStorage "graphics-falls-2" as {n, t} (kept 7 days); the page reloads after 400 ms (or when the tab is shown again), up to 4 falls. From 2 remembered falls the glass tree is replaced by the clip (asset 5); snow and ornaments stay live.

URL parameters: "?flat" forces the picture version; "?info" shows a white box of black 13px monospace text (fixed, 12px from the top left, padding 12px 14px, radius 10px, z-index 9) with what was found on the device, refreshed every second; "?quality=0..5" fixes the level and disables adaptation; "?angle=<degrees>" freezes the tree at that angle.

Fallback (no WebGL2, "?flat", or the 3D module fails to load): root class "flat" hides the scene canvas. A video with id "still" (asset 5; muted, loop, autoplay, playsinline, preload auto, aria-hidden) is inserted before the scene canvas: fixed, left 50%, top 43.4%, centred, width min(87.9vh, 99vw); play is retried on the first pointer down or scroll; on error it is replaced by the still (asset 1). With gone, s being a smoothstep: translateY(-170vh×s(0.46, 1)) scale(1 + 1.5 s(0, 0.62)) rotate(10deg×s(0.46, 1)); hidden at 1. A 2D snow canvas "flatsnow" (fixed, full screen, pixel ratio up to 1.5): 260 flakes of soft bluish-white clump sprites (64px, pre-rendered), nine of them large and blurred; fall 0.035 to 0.14 screens per second, 14px sine drift, 60% fewer once the tree has left. The ornaments are the three stills drawn on the same canvases: on the stage, size 3.648 units where one unit = canvas height / (2×0.2309×taller×(7.9 - z)) pixels, at the film's x, y, rotated by -rz; in tiles, full size, rotated by sin(turn)×0.08. Scroll scenes, basket and form work the same; no aura, no dust.

Reduced motion: no smooth scrolling, no film easing, no sways, no cursor dust; tree spin and snow at 0.6 speed.

## 12. Responsive rules

Tall screens (aspect ratio at most 1/1): --pace 0.62; --bars = 100vh - 100svh. ".display" --big min(11.6vw, 7.4vh). First image top 36%, width min(86vh, 97vw); fallback clip top 37%. Headline bottom = --bars + 7vh. Giant: top 82vh - --bars, --big min(16.5vw, 20vh). Cards: top 74vh - 0.7 --bars, left and right max(24px, 50vw - 280px); title --big min(10.4vw, 6.4vh); text max-width none, margin-top 1.7vh, line-height 1.45; list margin-top 1.3vh, rows padding 2px 0 at 14px; buy row margin-top 2vh, space-between, button flex 1 up to 300px. Shelf: one column minmax(0, 560px), rows 29svh, gap 1svh, top-aligned, padding 4svh 20px 0; each tile a grid: picture column 27svh (canvas min(27svh, 44vw)) on the left, name (min(6.4vw, 34px)), text (14px/1.4, margin-top 6px) and foot (height 48px, gap 14px, margin-top 1.2svh; price 28px; Buy min-width 92px, padding 12px 20px, 16px; count buttons 42x48, output min-width 24px; gap 6px when picked) left-aligned on the right. Form: inset 5svh 20px auto; title min(12vw, 7svh); order line 15px/1.4; inputs height 11.4svh, padding-top 2.2svh, font min(10.5vw, 6svh); caption top 0.6svh; send margin-top 2.4svh, button full width up to 420px. Footer: 20px sides, bottom --bars + 2.4svh, 13px, nav gap 16px, last link hidden. Bag: top 14px, right 14px, padding 10px 18px, 15px, nowrap; with class "low": centred horizontally at top 100svh - 54px. Under 380px wide: foot gap 8px, Buy min-width 78px, padding 12px 16px, count buttons 38px wide.

Short landscape (height at most 520px, aspect at least 1/1): ".display" 8vh; headline bottom 3vh; card title min(5vw, 12vh), text 14px/1.4 with margin-top 10px, spec list hidden, buy margin-top 14px; shelf gap 16px, padding 0 20px, canvas 56vh, name 20px, text hidden, foot margin-top 4px, price 26px, Buy min-width 96px, padding 11px 20px; form inset 6vh 6vw auto, title 9vh, order line 14px with margin-top 0.5vh, inputs two per row (inline-block, 48%), height 23vh, padding-top 5vh, font min(5vw, 11vh), caption top 2vh, send margin-top 1vh; footer hidden.

Resizes that change neither canvas size nor pixel ratio are ignored.

## 13. Final checklist

- All nine URLs of section 2 used verbatim; fonts and cursors embedded; one HTML file, one ES module, import map.
- First paint is the tree still; all texts, prices, timings and rules as specified above.