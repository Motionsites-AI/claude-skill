# Helio & Co: a hot sauce brand around one glass bottle

Build a single-page, four-section landing page for a fictional hot-sauce brand, HELIO & CO. One real 3D glass hot-sauce bottle stays pinned in the middle of the screen for the whole page while four full-screen sections scroll behind it. The bottle is genuinely see-through: everything behind it (the giant word, outline headlines, copy, chillies, the taco photo) is refracted and flipped through the sauce. Solid accent headlines and their buttons sit in front of the bottle. The hero auto-switches between two flavours, SOLAR and FLARE, with a liquid wipe that drags the giant word into S-shaped bends.

## 1. Stack

- One HTML file. three.js 0.160.0 as an ES module through an import map (three from `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js`, addons from `https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/`), using `RoomEnvironment` from `environments/RoomEnvironment.js`.
- Lenis 1.1.13 UMD from `https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js` for smooth scrolling. Do not rely on its autoRaf: call `lenis.raf(now)` yourself at the start of your own requestAnimationFrame loop, then read `lenis.animatedScroll`.
- One full-viewport WebGL canvas (fixed, z-index 0) draws the stage, every section's background content, the floating objects, the shadow and the bottle. A normal DOM layer (z-index 1) above it holds only the elements that must sit in front of the bottle or be clickable.

## 2. Assets 

| Asset | URL | Use |
|---|---|---|
| Object sheet (2048×2048, transparent WebP): two dried red chillies (top row) and black peppercorns (bottom row) | https://motionsites-ai.github.io/hot-sauce/assets/objects.webp | Floating chillies and peppercorns, cropped per item by UV |
| Bottle label art (2048×1360): mustard print on pure black, reading HELIO & CO / SOLAR / sun emblem / SMALL BATCH HOT SAUCE / signature | https://motionsites-ai.github.io/hot-sauce/assets/label.webp | Luminance used as the label's alpha map |
| Taco photo (1400×1244): three beef tacos with red sauce, cilantro and lime on a dark ceramic plate | https://motionsites-ai.github.io/hot-sauce/assets/tacos.webp | Rounded photo card in section 3 |

All three are served with `access-control-allow-origin: *`. Load images with `crossOrigin = 'anonymous'` so they can become WebGL textures.

Object sheet crops, as normalised rectangles with x and y from the top-left (x, y, w, h):

| Cell | Item | x | y | w | h |
|---|---|---|---|---|---|
| 0 | Dried chilli, stem top-left, tip bottom-right (about 40° below horizontal) | 0.079 | 0.114 | 0.358 | 0.308 |
| 1 | Curved dried chilli, stem top-right, tip bottom-left | 0.586 | 0.136 | 0.341 | 0.286 |
| 2 | One large peppercorn | 0.160 | 0.617 | 0.213 | 0.219 |
| 3 | Two peppercorns | 0.584 | 0.649 | 0.324 | 0.171 |

## 3. Fonts

| Role | Family | Weight | Source |
|---|---|---|---|
| Every display line: logo, nav, giant word, outline and solid headlines, pills, NEW badge | Anton | 400 | Google Fonts, latin woff2 |
| Body copy and feature blurb text | Newsreader | 400 | Google Fonts, latin woff2 |
| Small spaced feature titles | Archivo Narrow | 600 | Google Fonts, latin woff2 |

Self-host (or base64-embed) the latin woff2 files with `font-display: block`, and wait for `document.fonts.load` of all three before drawing any canvas text. Measure Anton's cap height at runtime (`measureText('H').actualBoundingBoxAscent / 100`, about 0.735 em). Size every Anton line by its cap height: font-size = cap ÷ capRatio.

## 4. Colours

| Token | Hex | Where |
|---|---|---|
| stage | #14120b | Page and canvas background, sections 2–4 always |
| mustard | #e6c254 | Giant word, solid headlines, logo, pills |
| slate | #626a8a | Nav links |
| ink | #eeede8 | Body copy, outline headline strokes |
| label | #8790b0 | Feature blurb titles |
| divider | #3f4145 | 1 px vertical dividers between feature blurbs |
| badge | #606485 | NEW starburst fill (text mustard) |

There are two flavour states. Only the hero changes colour; sections 2–4 stay on the dark stage.

| | SOLAR (A, default) | FLARE (B) |
|---|---|---|
| Giant word | SOLAR | FLARE |
| Hero background | #14120b | #e6c254 |
| Word colour | #e6c254 | #14120b |
| Hero copy colour | #eeede8 | #14120b |
| Badge fill / NEW text | #606485 / #e6c254 | #14120b / #e6c254 |
| Nav link colour | #626a8a | #3a3420 |
| Logo colour | #e6c254 | #14120b |
| Pill background / text | #e6c254 / #14120b | #14120b / #e6c254 |
| Hero copy, line 1 | Bright heat. Deep flavour. Solar is our signature hot sauce, | Golden heat. Sharp habanero. Flare is our sunniest hot sauce, |
| Hero copy, line 2 | crafted for people who like things a little hotter. | made for people who like their mornings a little louder. |
| Sauce colour / attenuation colour / emissive | #f06414 / #b0400e / #ff3c00 | #ffb020 / #d98a12 / #ff9a00 |
| Sauce attenuation distance | 3.2 × R | 3.8 × R |
| Label ink | #e6c254 | #14120b |

## 5. Scaling system

- Desktop uses a 1440×900 design frame. S = min(viewportWidth / 1440, viewportHeight / 900). The frame is centred: OX = (vw − 1440·S)/2 and OY = (vh − 900·S)/2. A design point (x, y) inside a section maps to screen (OX + x·S, OY + y·S) within that section.
- The mobile and portrait layout applies when the width is under 820 px or width/height is under 0.9. It uses a 390×844 frame with S = min(vw/390, vh/844), centred the same way. Tablets in portrait (768×1024) get this layout scaled up 1.21×, as a centred column.
- Each section is exactly one viewport tall (set its height in px from innerHeight). The page is 4 viewports, so the scroll is 3 viewports.
- Canvas textures are drawn at devicePixelRatio, capped at 2.

## 6. DOM (front layer), top to bottom

All front elements are absolutely positioned inside their section. Anton elements use line-height 1 and are placed so that their cap-height centre lands on the listed y. Measure the distance from the top of a 1 em line box to the cap top at runtime. Every section has `pointer-events: none`; links and buttons have `pointer-events: auto`.

Section 0 (hero):
- Logo "HELIO&CO", mustard Anton, cap height 34, x 56, cap-centre y 58.
- Four nav links, uppercase Anton, slate, cap height 17, cap-centre y 58, at x 490 ("SHOP NOW"), 612 ("OUR STORY"), 744 ("FIND US") and 860 ("BLOG"). Hidden on mobile.
- CART pill: x 1270, centre y 58, 114 × 48, fully rounded, mustard background, stage text, Anton cap 14, letter-spacing 0.02em.
- ORDER NOW pill: x 1225, centre y 775, 159 × 52, same style, cap 15.
- An invisible button over the giant word: width 1209, centred at x 725, height 0.4 × 1209, centred on y 453. Clicking it starts a flavour switch.
- Screen-reader copies of the word and hero copy (visually hidden).

Section 1: solid "SLOW" (right edge x 1338, cap-centre y 222, cap 163) and "BURN" (right edge x 1388, cap-centre y 417, cap 160), mustard Anton. ORDER NOW pill centred at x 840, y 676, 160 × 52.

Section 3: solid "ALL GOOD" (right edge x 1384, cap-centre y 244, cap 132) and "HEAT" (left edge x 1036, cap-centre y 401, cap 139). ORDER NOW pill at x 1226, centre y 616, 158 × 50.

On a nav or pill colour change, use CSS transitions: colour and background 0.35 s.

A full-screen stage-coloured veil sits above everything on load and fades its opacity to 0 over 0.6 s once the first frame is drawn. There is no other intro animation.

## 7. WebGL page layers (drawn on canvas textures)

Each section is a full-viewport plane in the 3D scene, textured with a 2D canvas the size of the viewport. Its background is filled with the stage colour, and the following are drawn into it:

Section 0, the hero, is drawn in three layers per flavour, for the switch shader:
1. Static layer: the background colour and the two-line hero copy in Newsreader, 23 px design size, at x 55 with baselines y 770 and 803.
2. Word mask: the giant word, white on transparent, Anton fitted so its ink width is exactly 1209 design px, centred at x 725, with its cap-centre at y 453. At 1440 wide the word is about 480 px tall.
3. Overlay: the NEW starburst (22 points, 14% point depth, radius 70) centred at (137, 252), with "NEW" in Anton at 0.52 × radius, centred, baseline at centre + 0.2 r. The overlay draws ON TOP of the word.

Sections 1–3 are drawn into one canvas each:
- Section 1: outline headline lines "YUP, IT", "BITES" and "BACK." in Anton, strokeText only (ink, line width 1.7 × S, round joins), cap 163, left x 55, cap-centres y 222, 412 and 603. Copy in Newsreader 23 at x 55 with baselines 754 and 789: "Real chillies. Black pepper. A slow build" / "of heat that keeps you coming back."
- Section 2: outline "MADE IN SMALL", "BATCHES, FELT", "FOR HOURS.", cap 124, cap-centres 203, 354 and 506. Copy at baselines 686 and 721: "Small batches, big flavour. We let time," / "real ingredients and patience do the work." The taco photo card is drawn with a rounded-rect clip of radius 40, x 763, 622 × 555, vertically centred on y 453, cover-cropped.
- Section 3: outline "NOT YOUR", "AVERAGE", "DRIZZLE.", cap 124, cap-centres 177, 321 and 456. Three feature blurbs sit at x 55, 477 and 825.
  - Titles: Archivo Narrow 600, 13 px, colour #8790b0, letter-spacing 1.4 px, baseline 587.
  - Body: Newsreader 16 at baselines 618 and 647.
  - Text: REAL INGREDIENTS / "No shortcuts. Just pure," / "bold flavour."; SMALL BATCHES / "Crafted in small batches" / "for maximum taste."; LASTING HEAT / "A slow burn that" / "sticks around."
  - Two 1 px dividers (#3f4145) at x 420 and 768, from y 572 to 664.

## 8. Floating objects

Each object is a flat plane with the object sheet as its texture, UV-cropped to its cell, `alphaTest 0.5` (not transparent, so it is part of what the glass refracts). The plane width is listed below, its height is width × (cell h / cell w), and "rot" is rotation about the screen axis in radians (positive is counter-clockwise).

| Section | Cell | Centre (x, y) | Width | Rot | Parallax |
|---|---|---|---|---|---|
| 0 | 0 | 880, 220 | 205 | −2.34 | 1.0 + idle float |
| 1 | 0 | 697, 177 | 205 | 0.05 | 1.5 |
| 1 | 2 | 805, 166 | 44 | 0 | 1.5 |
| 1 | 2 | 888, 244 | 50 | 1.2 | 1.5 |
| 1 | 2 | 1248, 588 | 50 | 2.0 | 1.5 |
| 1 | 2 | 1025, 669 | 50 | 0.6 | 1.5 |
| 1 | 2 | 1265, 726 | 52 | 2.6 | 1.5 |
| 1 | 1 | 1084, 738 | 150 | 0.1 | 1.5 |
| 2 | 0 | 812, 732 | 160 | 0.1 | 1.5 |
| 2 | 1 | 1360, 664 | 120 | 0.5 | 1.5 |
| 2 | 2 | 1208, 727 | 44 | 0.3 | 1.5 |
| 3 | 0 | 825, 173 | 180 | 3.14 | 1.5 |
| 3 | 0 | 404, 762 | 290 | 3.3 | 1.5 |
| 3 | 2 | 187, 786 | 32 | 0 | 1.5 |

The motion:
- Let d = scrollY − sectionIndex × viewportHeight. Screen y = rest y + sectionIndex × vh − scrollY − d × (parallax − 1). Objects with parallax 1.5 move 1.5× faster than the page.
- Spin: rotation += d × 0.00045 rad per px, for parallax 1.5 objects only.
- The hero chilli's idle float: y += sin(t × 0.9 + phase) × 3 px and rotation += sin(t × 0.6 + phase) × 0.02, where t is in seconds and phase is random.
- Hide objects that are more than 300 px outside the viewport.

## 9. Camera and depth

- Perspective camera, FOV 18°. Its distance CAMZ = (vh/2) ÷ tan(9°), so world units at z = 0 equal screen pixels. No tone mapping, sRGB output, antialias on.
- All page layers (section planes, objects, shadow) sit deep at z = −1100 and are scaled by KZ = (CAMZ + 1100)/CAMZ, which keeps them pixel-perfect. Their x and y positions are multiplied by KZ too. This keeps the turning bottle from clipping into them.
- The section planes are vh × KZ apart vertically, and plane i's y = −(i × vh − scrollY) × KZ.
- Lighting:
  - environment: RoomEnvironment through PMREM (sigma 0.04);
  - a directional light, intensity 2.2, from direction (−0.6, 1, 0.9);
  - an ambient light, intensity 0.35.

## 10. The bottle (built in code)

Profile: the bottle is a solid of revolution. Its axis runs from the base (u = 0) to the cap end (u = 686). The radius r is in the same px units, and the body radius is R = 90.

| u | 0 | 2 | 3 | 5 | 9 | 16 | 30 | 296 | 316 | 336 | 356 | 376 | 416 | 456 | 496 | 536 | 576 | 590 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| r | 0.1 | 30 | 58 | 74 | 84 | 89 | 90 | 90 | 87.5 | 83 | 78 | 71 | 59 | 47 | 40 | 34.6 | 33 | 33.3 |

Sample it every 2 units with linear interpolation, then Gaussian-smooth the radius (σ = 9 px, window ±30 px; leave u < 20 alone). A spline overshoots and leaves a visible ridge where the body meets the shoulder.

Meshes (LatheGeometry, 128 segments). Build them along +Y, then rotate their parent −90° about Z so the neck points to screen-right:

1. **Glass shell.** The outer profile, plus a punt: the base dome pushes 14 units inward over a 58-unit radius. Material: MeshPhysicalMaterial with black colour, roughness 0.02, metalness 0, `transparent`, opacity 1, `AdditiveBlending`, envMapIntensity 0.55, depthWrite off. It adds only reflections and highlights, and never washes out the sauce.
2. **Sauce.** The same profile inset by 2.2 units, from u 12 to u 586, closed at both ends. Material: MeshPhysicalMaterial with these settings:
   - transmission 0.96, roughness 0.06, ior 1.38, thickness 2R;
   - colour, attenuation colour and distance from the flavour table;
   - specularIntensity 1, envMapIntensity 0.35;
   - emissive from the flavour table at intensity 0.4.

   Patch the shader so the emissive is multiplied by pow(clamp(dot(normal, normalize(vViewPosition)), 0, 1), 2.6). That makes it a backlit glow: bright where the sauce faces the camera, dark at the rims. This sauce is what refracts the page.
3. **Wax cap.** A custom grid, 160 angle steps × 60 steps along the axis. For each angle θ, the wax starts at u = 590 − drip(θ). drip(θ) is the maximum of 6 and the drip bumps below, where each bump is length × exp(−Δθ² / (2·width²)) with wrapped angular distance:

   | Centre (rad) | 0.4 | 1.9 | 3.0 | 4.5 | 5.6 |
   |---|---|---|---|---|---|
   | Length | 22 | 14 | 26 | 17 | 11 |
   | Width | 0.42 | 0.36 | 0.45 | 0.40 | 0.35 |

   The cap radius along u:
   - below 592: a thin layer over the neck, neck radius + 2.6 × min(1, (u − start)/7 + 0.25);
   - from 592 to 600: flares from 33.3 to 39.8;
   - from 600 to 668: 39.8 + 2.6 × sin of the progress × π;
   - over the last 18 units: closes with a rounded end, r = 39.8 × √(1 − 0.92 e²).

   A small bead (+0.9 × a Gaussian around start + 4) rounds the drip tips. Material: MeshPhysicalMaterial with colour #a50f17, roughness 0.3, clearcoat 1, clearcoatRoughness 0.12, sheen 0.3 in #ff5a5a, envMapIntensity 1.2.
4. **Label.** An open CylinderGeometry with radius R + 0.8, height 230, centred at u 165, 128 segments, covering a 250° arc centred on the front (thetaStart −125°). Material: MeshStandardMaterial in the flavour's label ink colour, with the label art as `alphaMap` (no colour space), transparent, roughness 0.45, depthWrite off. The text runs around the bottle, so SOLAR reads along the circumference like a printed label. For FLARE, build a second alpha map in a canvas:
   - draw the label art;
   - fill a black rectangle at (655, 274, 736 × 392) on the 2048 × 1360 image;
   - draw "FLARE" in white Anton, stretched to fill exactly x 669–1377 with baseline 652 and cap height 368.

   Swap the alpha map when the flavour swaps.
5. **Shadow.** A flat plane with a soft elliptical gradient: black at 0.85 alpha in the centre, 0.35 at 55%, 0 at the edge, squashed vertically to a quarter. Opacity 0.5. It sits at depth −1097 under the bottle, 10 × S to the right and 0.95 × R × bottleScale below the bottle centre. Its size is the bottle length × (1.05 − 0.3 × yawProgress) by 1.2 × R × bottleScale. Hide it while the bottle is off-screen during a switch.

Placement:
- Bottle length on screen = 864 × S on desktop (330 × S on mobile). bottleScale = that ÷ 686.
- The bottle's centre x is design 735 and its centre y is 450 on desktop (195 and 470 on mobile).
- It sits in front of the page at z = R × bottleScale + 30. Divide its position and scale by the perspective magnification CAMZ/(CAMZ − z) so it lands at exactly those screen pixels.
- The pivot is the BASE: the group origin is at the base (centre x − length/2), so turns keep the base in place and swing the neck.

## 11. Scroll-driven bottle pose

Let sc = scrollY ÷ viewport height (0 at the hero, 3 at the last section), and smoothstep(a, b, x) the usual cubic.

| Channel | Formula | Meaning |
|---|---|---|
| Tilt (rotation about the screen Z axis, at the base pivot) | −0.087 rad × (1 − smoothstep(0, 0.9, sc)) | Hero: the neck dips about 5° to the right. Level from section 2 on. |
| Roll (about the bottle's own long axis) | 0.55 + sc × π | About one full turn per two screens. The label travels around the bottle. |
| Yaw (about the vertical axis, at the base) | 0.7 × smoothstep(2.25, 3.0, sc) | Last section: the base swings toward the viewer and the neck recedes. The on-screen length shrinks to about 0.76×. |

Everything reverses on scroll up, because it is a pure function of scroll.

Lenis settings: lerp 0.085, wheelMultiplier 0.9, smoothWheel on. A full scroll takes about 8 s to travel 3.5 screens, with a soft inertial ease.

## 12. Flavour switch (1.35 s total)

Triggers:
- Autoplay every 4 s while sc < 0.25 and the tab is visible. The 4 s timer restarts after each switch and whenever the page is scrolled past 0.25.
- A click on the giant word.

It is disabled entirely under reduced motion.

Timeline, in seconds after the start:

| Window | What happens | Easing |
|---|---|---|
| 0 – 0.43 | The current bottle slides out to the left by vw × 0.5 + 0.8 × bottle length | ease-in cubic t³ |
| 0.43 | The sauce colour, emissive, attenuation, label ink and label alpha map swap to the new flavour (also if a frame jumps past this moment) | — |
| 0.43 – 0.90 | The bottle is hidden | — |
| 0.23 – 1.07 | Wipe progress pw goes 0 → 1 | ease-in-out cubic |
| 0.90 – 1.35 | The new bottle slides in from the right, from the same distance, to the centre | ease-out cubic 1 − (1 − t)³ |
| 1.35 | The new state becomes A. The hero textures are rebuilt for (new, new) and pw resets to 0 | — |

Hero shader (fragment, on the hero plane's UVs). The inputs are the two static layers tA and tB, the two word masks wA and wB with colours cwA and cwB, the two overlays oA and oB, and pw:
- **Wave:** 0.045 × sin(uv.y × 7 + pw × 2π) + 0.025 × sin(uv.y × 15 − pw × 9).
- **Wipe edge (x):** mix(1.12, −0.12, pw) + wave × smoothstep(0, 0.15, pw) × smoothstep(1, 0.85, pw). The edge sweeps from right to left, and the new state is on the right of it (onNew = step(edge, uv.x)).
- **Bend near the edge:**
  - near = exp(−((uv.x − edge)/0.16)²);
  - s = sin((uv.y − wordBaselineUv) ÷ wordCapHeightUv × 2π + 1.2);
  - bend = 0.07 × near × s × smoothstep(0, 0.12, pw) × smoothstep(1, 0.88, pw).
- **Old word** is sampled at uv + (pw × 0.30 + bend, 0), so it is dragged left and bent into S-curves. **New word** is sampled at uv + (−(1 − pw) × 0.22 + bend, 0), so it slides in from the right with the same liquid bend. Zero out samples whose x falls outside 0–1.
- **Composite:**
  1. the base is tA or tB by side;
  2. then the old word colour is drawn where the old mask is set AND the pixel is on the old side;
  3. then the new word colour on the new side;
  4. then the overlay of the matching side (no displacement).

  Output it opaque through the colorspace include.
- **DOM colours:** each nav link, the logo and the pills change to the new colours at the moment the wipe edge passes their horizontal centre. Compute that delay from the eased progress, with the colour transition at 0.35 s.

## 13. Mobile layout (390 × 844 frame)

- **Hero:**
  - logo 20 px cap at (20, 34), no nav, CART pill 70 × 34 at x 300;
  - word fitted to 350 wide, centred at (195, 470);
  - badge radius 40 at (300, 300);
  - the copy wraps in Newsreader 17 from x 20, baseline 650, 26 px leading;
  - ORDER NOW 130 × 42 at x 20, y 760;
  - hero chilli 120 wide at (230, 330).
- **Section 1:**
  - outline headline cap 66 at cap-centres 190, 270, 350;
  - SLOW and BURN cap 66, right-aligned at 370, at 585 and 662;
  - copy 15 px at baselines 730 and 754;
  - ORDER NOW at x 20, y 800.
- **Section 2:**
  - outline cap 50 at 120, 180, 240;
  - copy at 300 and 324;
  - taco card 350 × 300 at x 20, centred y 610, radius 26.
- **Section 3:**
  - outline cap 50 at 120, 180, 240;
  - ALL GOOD and HEAT cap 54, right-aligned at 370, at 330 and 392;
  - blurbs stacked at x 20: titles at 600, 660, 720 and one-line bodies at 620, 680, 740;
  - ORDER NOW at 795.
- **Bottle:** length 330, centred at (195, 470). Objects scale down accordingly.
- Nothing may leave the viewport. Body text stays at least 15 px and tap targets at least 34 px tall.

## 14. Reduced motion

Under prefers-reduced-motion:
- no Lenis (native scroll);
- no switch autoplay;
- no idle float.

The bottle pose still follows the scroll, because it is the content.

## 15. Acceptance checklist

- The bottle stays at the same screen spot through all four sections and never clips into the page layers, even when it turns in the last section.
- Text and objects that pass behind the bottle are visibly bent and flipped through the sauce. The sauce reads as rich red-orange on the dark stage, with highlights.
- SLOW BURN, ALL GOOD HEAT and their pills draw over the bottle. Outline headlines, copy, chillies and the taco card draw under it.
- The hero tilt, the roll of the label around the bottle and the last-section turn all follow the scroll both ways.
- The switch matches the timeline to within a frame:
  - the bottle exits left;
  - the liquid wipe moves right to left with S-bent letters;
  - the nav and pills recolour as the edge passes;
  - the new bottle settles by 1.35 s;
  - FLARE shows an amber bottle with a dark FLARE label.
- Desktop 1440×900, tablet 768×1024 and mobile 390×844 all show every element without overlaps.