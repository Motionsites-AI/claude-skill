# Crux Club: an interactive walk through an indoor climbing gym

Build a full-screen, single-page interactive tour of a fictional indoor climbing gym, **Crux Club**: a converted concrete warehouse with a plywood boulder cave, a twelve metre lead wall, a training board room and a gear shop. It opens on a photoreal isometric dollhouse of the gym with the roof off. Five switches change it live (wall lights, cafe lamps, street lamps, holds, front door). One click on a room drops the building's roof on, swoops to the street and walks the visitor in at eye level. From there they walk between five stops with W/S or the scroll wheel, look around by dragging or with A/D, tap dots on walls, classes and gear to build a day pass, follow themselves on a minimap, or lift up into a top-down plan. Nothing on the page scrolls: it is one fixed canvas with interface on top. One HTML file, inline CSS and JS, no framework. The only external script is mp4box.js 0.5.2, loaded inside a worker to read video frames. Recreate it exactly as specified.

## 1. Fonts

| Role | Font | Settings |
|---|---|---|
| Display: logo, headings, card titles, loader (`.d`) | **Archivo** variable (width 62–125, weight 100–900) | weight 900, `font-stretch: 65%`, uppercase, line-height .9, letter-spacing -.005em |
| Labels: tabs, chips, tags, buttons, box button (`.l`) | **Archivo** | weight 800, `font-stretch: 92%`, sentence case |
| Body: paragraphs, switch labels, hint, list rows | **Figtree** variable (300–900) | weight 500, 16px/1.35 on body |

Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Figtree:wght@300..900&display=swap`
Latin font files (the standalone embeds them as base64): `https://fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdnoLmvDIaI.woff2` and `https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DaRvzig.woff2`

## 2. Colours

| Token | Value | Use |
|---|---|---|
| `--cream` | `#F7F4EF` | text on photos, tags, day pass panel, knobs that are off, dots, minimap cone |
| `--butter` | `#FF6A3D` | coral orange: active view tab (white text), count badge (white numeral), knob of a switch that is on, minimap dot outline |
| `--paper` | `#E9E6E1` | page background, loader, minimap background |
| `--cocoa` | `#26282B` | charcoal: headings on the pale page, active room chip, tracks of switches that are on, buttons |
| `--ink` | `#000` | body text, button hover |
| `--line` | `rgba(38,40,43,.2)` | hairlines between rows |

Cards use `rgba(247,244,239,.95)`. Tint hover is `rgba(38,40,43,.1)`. The switch track when off is `rgba(38,40,43,.22)`. There is no dark gradient, scrim or text shadow anywhere: text sits straight on the photos.

## 3. Units

Every interface size is `calc(N * var(--u))`, N in design pixels at 1440 × 800. `--u: clamp(.86px, min(100vw/1440, 100vh/800), 1.35px)`. At 820px and narrower `--u: clamp(.9px, 100vw/400, 1.3px)`. UI easing everywhere: `cubic-bezier(.2,.7,.2,1)`. Cards have a 16u radius; every pill is 99px.

## 4. Assets (use these exact URLs)

Photos are WebP files in this repository, each in three widths: `<id>-3072.webp`, `<id>-1920.webp` (use it when the shorter screen side is under 700px) and `<id>-900.webp`. The URLs below are the 3072 versions; swap the number for the other widths. The host sends open CORS headers, so the pictures can be WebGL textures and the clips can be fetched.

### 4.1 Photos

There are seven places ("nodes"), numbered 0 to 6. Every switch photo is pixel-aligned with its own base photo, so they can be blended.


**Node 0: Plan** (16:9 model shot on a plain light warm-grey backdrop)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/91f727de-3072.webp |

**Node 1: Climbing gym** (16:9 model shot on a plain light warm-grey backdrop)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/660f8ed4-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/3c2f1d58-3072.webp |
| Cafe lamps off | https://motionsites-ai.github.io/climbing-gym/assets/91642a49-3072.webp |
| Street lamps off | https://motionsites-ai.github.io/climbing-gym/assets/6ac7f939-3072.webp |
| Holds stripped from the walls | https://motionsites-ai.github.io/climbing-gym/assets/3d1d2165-3072.webp |
| Front doors closed | https://motionsites-ai.github.io/climbing-gym/assets/056f64c9-3072.webp |
| Wall lights off AND holds stripped / doors closed | https://motionsites-ai.github.io/climbing-gym/assets/2ed94cf3-3072.webp |

**Node 2: Reception** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/d07dd527-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/b7497f00-3072.webp |
| Cafe lamps off | https://motionsites-ai.github.io/climbing-gym/assets/ce342d0d-3072.webp |
| Street lamps off | https://motionsites-ai.github.io/climbing-gym/assets/092228c6-3072.webp |
| Front doors closed | https://motionsites-ai.github.io/climbing-gym/assets/2b63ee55-3072.webp |
| Wall lights off AND holds stripped / doors closed | https://motionsites-ai.github.io/climbing-gym/assets/3449a2b3-3072.webp |

**Node 3: Boulder cave** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/52756112-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/9cdd3026-3072.webp |
| Cafe lamps off | https://motionsites-ai.github.io/climbing-gym/assets/dbfa6ec0-3072.webp |
| Holds stripped from the walls | https://motionsites-ai.github.io/climbing-gym/assets/e908d095-3072.webp |
| Wall lights off AND holds stripped / doors closed | https://motionsites-ai.github.io/climbing-gym/assets/aa577466-3072.webp |

**Node 4: Lead wall** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/9fb6df2b-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/281e34a8-3072.webp |
| Holds stripped from the walls | https://motionsites-ai.github.io/climbing-gym/assets/6e8377ee-3072.webp |
| Wall lights off AND holds stripped / doors closed | https://motionsites-ai.github.io/climbing-gym/assets/d7f41289-3072.webp |

**Node 5: Training board** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/a1ed6771-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/10124539-3072.webp |

**Node 6: Gear shop** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://motionsites-ai.github.io/climbing-gym/assets/1548b518-3072.webp |
| Wall lights off | https://motionsites-ai.github.io/climbing-gym/assets/8d85952a-3072.webp |

### 4.2 Walk clips

Six H.264 clips, 1920 × 1080, 25 fps, 130 frames, no sound. Clip i joins node i to node i+1: its first frame is node i and its last frame is node i+1. Played backwards it walks back.

| Clip | What happens | URL |
|---|---|---|
| 0 | Plan to 3D view: the camera starts straight above the roofless model, then tilts and lowers to the three-quarter view | https://motionsites-ai.github.io/climbing-gym/assets/d3d842e8.mp4 |
| 1 | 3D view to reception: a flat concrete roof slab with a dark steel edge comes down like a lid and lands on the model, the camera swoops to street level, trees and the street slide in, it stops square to the open glass doors under the CRUX CLUB sign | https://motionsites-ai.github.io/climbing-gym/assets/5ca75783.mp4 |
| 2 | Reception to boulder cave: glides through the open glass doors past the plywood reception desk with the coral-orange panel and stops facing the overhanging boulder cave above the grey crash mats | https://motionsites-ai.github.io/climbing-gym/assets/e19d0658.mp4 |
| 3 | Boulder cave to lead wall: turns right past the reception desk through the open doorway and stops facing the tall plywood wall with three ropes and the coral-orange panel | https://motionsites-ai.github.io/climbing-gym/assets/a74a0f08.mp4 |
| 4 | Lead wall to training board: turns right through the doorway beside the harness rack and stops facing the steeply tilted training board with its grid of lit holds | https://motionsites-ai.github.io/climbing-gym/assets/7886d3ef.mp4 |
| 5 | Training board to gear shop: turns right through the glass doorway and stops facing the plywood wall of climbing shoes, ropes and chalk bags | https://motionsites-ai.github.io/climbing-gym/assets/a69308bc.mp4 |

Playback tables (17 evenly spaced points, linear between them) that even out each clip so it never sits still at its end. Input is progress along the hop, output is the fraction of the clip's frames:

| Clip | Table |
|---|---|
| 0 | 0.0, 0.0715, 0.1294, 0.183, 0.2347, 0.2855, 0.3362, 0.3869, 0.4382, 0.4905, 0.5438, 0.5985, 0.6554, 0.7154, 0.7811, 0.8611, 1.0 |
| 1 | 0.0, 0.0847, 0.1576, 0.2236, 0.2834, 0.3378, 0.3893, 0.4392, 0.4882, 0.5371, 0.5863, 0.6359, 0.686, 0.7379, 0.7934, 0.8572, 1.0 |
| 2 | 0.0, 0.0599, 0.1165, 0.1703, 0.2217, 0.2716, 0.3214, 0.3728, 0.4266, 0.4825, 0.5386, 0.5952, 0.6539, 0.7151, 0.7799, 0.8532, 1.0 |
| 3 | 0.0, 0.0658, 0.1255, 0.1823, 0.238, 0.2939, 0.3508, 0.4088, 0.4671, 0.5243, 0.5799, 0.6352, 0.6897, 0.7426, 0.7959, 0.8589, 1.0 |
| 4 | 0.0, 0.0536, 0.1068, 0.1602, 0.2144, 0.269, 0.3239, 0.3795, 0.4357, 0.492, 0.5483, 0.6058, 0.664, 0.7236, 0.7892, 0.8704, 1.0 |
| 5 | 0.0, 0.0762, 0.1427, 0.2024, 0.2578, 0.3099, 0.3602, 0.4103, 0.4619, 0.5146, 0.5685, 0.624, 0.6814, 0.7419, 0.8068, 0.8791, 1.0 |

Library (worker only): `https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js`

## 5. Layers, back to front

1. `canvas` fixed, full viewport, `touch-action: none`, cursor grab / grabbing.
2. Pins (z 4; an open pin goes to 8).
3. Interface (z 5), the day pass panel (z 12), the loader (z 30).

`body.walk` is set whenever the position is above 1.3. It turns the logo, heading and text cream (no shadow, no shade behind them) and shows the minimap.

## 6. Interface (positions in u)

- **Logo** "Crux Club": left 40, top 26, size 34, stretch 72%. Click returns to the 3D view.
- **View tabs** (centred, top 22, height 44, 4 padding, cream card pill): "3D view", "Walk", "Plan". Size 14.5, padding 0 22. The active one is coral orange with white text. Walk goes to the last room visited, reception at first.
- **Day pass button** (right 40, top 22, height 44, charcoal pill, cream text): "Your day pass" and a 28 round coral-orange badge with a white numeral, with the count in tabular numerals. The badge pops to 1.35 and back over .45s on each add.
- **Heading** (left 40, top 96, width 430): an h1 at size 74 with `white-space: pre-line` (the 3D view heading is two lines, "The" then "climbing gym") and a paragraph at 17.5/1.32, max 275 wide, 12 below. While walking it moves to the lower left, its bottom edge at `142 + 42 × (number of visible switches)`, so it sits directly above the switch panel. When the place changes, the heading and then the paragraph (.07s later) come in from .35em lower, blur 6px and opacity 0, over .6s.
- **Switch panel** (left 40, bottom 104, width 228, padding 8 16, cream card): rows 42 high, Figtree 600 at 15.5, hairlines between them, each a `role="switch"` button with a 40 × 23 track and a 17 knob that slides 17 over .35s. On: charcoal track, coral-orange knob. Off: pale grey track, cream knob. Only the switches that affect the current place are shown. The plan has none.
- **Room chips** (centred, bottom 28, cream pill, 5 padding, 6 gap): "Reception", "Boulder cave", "Lead wall", "Training board", "Gear shop". Height 40, padding 0 20, size 14.5; the current one is charcoal with cream text.
- **Hint** (centred, bottom 92, `rgba(38,40,43,.78)` pill, cream text 14.5): a cream key cap "WASD" then "to walk. Drag to look around." Shown while walking until the visitor has dragged or used keys or the wheel three times. If a clip is not decoded yet it reads "Opening the way 43%" without the key cap.
- **Minimap** (right 40, top 84, width 248, ratio 3:2, 16 radius): the plan photo at w=900, cropped to the rectangle x 0.133, y 0.065, width 0.734, height 0.87 of the picture. On top, an SVG (viewBox 300 × 200) with a charcoal dot (radius 8.5, coral-orange 3.5 outline) and a cream 82% view cone (`M0 0 L-26 -46 A53 53 0 0 1 26 -46Z`). Clicking it opens the plan.
- **Loader**: full-screen paper colour with "Crux Club" at `clamp(44px,9vw,130px)`, filled left to right from 16% charcoal to solid charcoal as it loads, then wiped upward (`clip-path: inset(0 0 100% 0)`, .7s, `cubic-bezier(.7,0,.2,1)`). It leaves as soon as the 3D photo and the fonts are ready; everything else loads behind.

## 7. Copy

| Node | Heading | Paragraph | Switches |
|---|---|---|---|
| 0 Plan | The plan | One front door, four rooms. Pick a wall and walk in. | none |
| 1 Climbing gym | The
climbing gym | Roof off, chalk up. Flip a switch, or pick a wall and walk in. | Wall lights, Cafe, Street lamps, Holds, Front door |
| 2 Reception | Reception | Doors at seven, last climb at ten. Shoes are at the desk. | Wall lights, Cafe, Street lamps, Front door |
| 3 Boulder cave | Boulder cave | Reset every Tuesday. Tap a dot to add to your day pass. | Wall lights, Cafe, Holds |
| 4 Lead wall | Lead wall | Twelve metres, three auto-belays, one orange arête. | Wall lights, Holds |
| 5 Training board | Training board | Forty degrees and a hundred and ninety-eight holds. Bring skin. | Wall lights |
| 6 Gear shop | Gear shop | Everything you forgot, and a few things you did not know you needed. | Wall lights |

### Pins

Positions are fractions of the 16:9 frame (0,0 top left; 1,1 bottom right). Values outside 0–1 sit in the wider part of the photo and appear when the visitor looks around.

| Node | Type | x, y | Title | Text | Price |
|---|---|---|---|---|---|
| Plan | room tag | 0.500, 0.875 | Reception | walks to that room | |
| Plan | room tag | 0.400, 0.530 | Boulder cave | walks to that room | |
| Plan | room tag | 0.390, 0.210 | Lead wall | walks to that room | |
| Plan | room tag | 0.620, 0.210 | Training board | walks to that room | |
| Plan | room tag | 0.640, 0.520 | Gear shop | walks to that room | |
| Climbing gym | room tag | 0.565, 0.790 | Reception | walks to that room | |
| Climbing gym | room tag | 0.550, 0.545 | Boulder cave | walks to that room | |
| Climbing gym | room tag | 0.595, 0.365 | Lead wall | walks to that room | |
| Climbing gym | room tag | 0.785, 0.445 | Training board | walks to that room | |
| Climbing gym | room tag | 0.720, 0.620 | Gear shop | walks to that room | |
| Reception | room tag | 0.500, 0.533 | Boulder cave | walks to that room | |
| Reception | dot | 0.536, 0.734 | Day pass | Every wall, all day. Go out for lunch and come back in. | €18.00 |
| Reception | dot | 0.129, 0.424 | Coffee before chalk | The cafe corner opens with the doors. Climbers and non-climbers welcome. |  |
| Reception | dot | 1.064, 0.718 | Ride in | Twelve covered bike hoops by the door, and a pump at the desk. |  |
| Boulder cave | dot | 0.500, 0.331 | The roof | Four metres of 45 degree overhang with a jug at the lip. Feet stay on, mostly. |  |
| Boulder cave | dot | 0.207, 0.315 | The diamond | A fibreglass volume that moves to a new panel at every reset. |  |
| Boulder cave | dot | 0.500, 0.620 | Boulder intro | One hour with a setter: falling, footwork and your first top. | €25.00 |
| Boulder cave | dot | 0.357, 0.467 | Pink circuit | Twelve problems for a first week on the wall. Big holds, short falls. |  |
| Boulder cave | dot | 0.014, 0.500 | Flat white | Pulled on the two-group by the arched window. | €3.50 |
| Boulder cave | dot | 1.079, 0.413 | Rental shoes | Flat, forgiving and aired overnight. Sizes 35 to 49. | €4.00 |
| Boulder cave | room tag | 0.893, 0.424 | Lead wall | walks to that room | |
| Lead wall | dot | 0.500, 0.070 | Auto-belay | Clip the strap to your belay loop, climb, let go. It lowers you at walking pace. |  |
| Lead wall | dot | 0.686, 0.326 | Orange arête | The line everyone ends up on. Graded 6b+, feels harder after lunch. |  |
| Lead wall | dot | 0.500, 0.554 | Intro to ropes | Ninety minutes with a coach: knots, clipping and falling on purpose. | €35.00 |
| Lead wall | dot | 0.893, 0.702 | Harness hire | Adjustable leg loops, checked every morning. | €5.00 |
| Lead wall | room tag | 1.036, 0.565 | Training board | walks to that room | |
| Training board | dot | 0.507, 0.315 | The board | Every hold has a light. Pick a problem on the tablet and the wall shows you where to go. |  |
| Training board | dot | 0.586, 0.500 | Board hour | One hour on the board for up to four climbers. | €6.00 |
| Training board | dot | 0.043, 0.315 | Hangboards | Two beech boards with 20 mm edges and slopers, mounted at reach height. |  |
| Training board | dot | 0.053, 0.653 | Chalk ball | Refillable, low dust, kind to the filters. | €6.00 |
| Training board | dot | 0.824, 0.582 | The other muscles | Kettlebells, rings and a plyo box for everything climbing forgets. |  |
| Training board | room tag | 1.050, 0.500 | Gear shop | walks to that room | |
| Gear shop | dot | 0.471, 0.407 | Edge shoe | Stiff, downturned and sticky. For small footholds and steep walls. | €135.00 |
| Gear shop | dot | 0.607, 0.320 | All-day shoe | A flat last and a soft heel. The pair you keep on between climbs. | €95.00 |
| Gear shop | dot | 0.167, 0.424 | Harness | Four gear loops, padded waist, 380 grams. | €70.00 |
| Gear shop | dot | 0.314, 0.456 | Quickdraw set | Six draws, 12 cm, keylock gates. | €85.00 |
| Gear shop | dot | 0.336, 0.680 | 60 m rope | 9.5 mm, dry treated, with a middle mark. | €165.00 |
| Gear shop | dot | 0.529, 0.756 | Chalk bag | Fleece lined, with a brush loop and a belt. | €22.00 |
| Gear shop | dot | 0.881, 0.326 | Helmet | Vented shell, 220 grams, fits over a beanie. | €60.00 |

- **Room tag**: cream pill, height 32, padding 0 14, charcoal text 13.5, shadow `0 3px 14px rgba(0,0,0,.22)`; hover inverts to charcoal.
- **Dot**: 44px hit area, a 26 cream circle with a 4.5-radius charcoal centre, shadow `0 2px 12px rgba(0,0,0,.45)`, scales to 1.22 on hover and when open.
- **Pop card**: 268 wide, padding 18 20, shadow `0 10px 34px rgba(0,0,0,.28)`; title 31 (stretch 69%), text 15.5/1.32, then a row with the price (Archivo 800, 22) and an "Add to day pass" charcoal pill. It opens from the dot's corner (scale .92 to 1 over .35s), up and to the right by default, to the left when the dot is past 62% of the width, downward when the dot is in the top 36%. One card open at a time; clicking the scene, walking or Escape closes it.
- Pins only show once the view has settled, and follow the photo as it pans.
- The button says "Added" for .9s after a click. When the Holds switch is off, every button is disabled and reads "Reset Tuesday".

### Day pass panel

Right 40, top 78, width 340, padding 22 24 24, solid cream, shadow `0 14px 44px rgba(0,0,0,.28)`; slides down 10px over .4s.
- Empty: "Still empty." / "Walk to the boulder cave and tap a dot on anything that looks good." / button "Go to the boulder cave" (closes the panel and walks there).
- With items: "Your day pass", rows 50 high with name, − quantity +, line total; a "Total" row in Archivo 800 at 19; button "Book it for Saturday".
- After that button: "See you on the wall." / "Your day pass is at reception, with shoes in your size and a chalk bag on the desk. This is a demo, so nothing was ordered." and the day pass empties.

## 8. The scene (WebGL 1, one full-screen triangle)

### 8.1 Coordinates

Everything is measured in a 16:9 frame, the same frame the clips use. Nodes 0 and 1 fill it exactly. The wide room photos contain it as a centred crop: x from .15 to .85 and y from .04126 to .95876 of the photo. So a photo's centre crop and the film's end frame line up, and the extra photo at the sides is what you see when you look around.

- Frame width on screen: cover (`max(W, H × 16/9)`). The plan is drawn at 90% of cover. On tall or narrow windows nodes 0 and 1 shrink so the whole model fits: `min(cover, W / .66)` up to 820px wide, `W / .8` above.
- On desktop the model views are shifted right to clear the interface: the camera centre moves by +.04 of the frame at node 1 (the model sits right of centre in its photo, so this brings it back toward the middle while keeping the left clear for the heading) and −.05 at node 0. On phones node 1 uses +.12 so the model is centred, easing to 0 at node 2.
- Outside the frame, the edge colour is stretched and blended to rgb(.913, .902, .882) over .14 of a frame, so the backdrop never ends.

### 8.2 Combining the switches

Each switch has a weight from 0 (on, the default) to 1 (off) that eases toward its target (rate 7 per second in, 9 out). For each pixel, with b = base:

1. Start with q = b.
2. **Holds** and **Front door** replace pixels: q mixes to that photo by its weight. The door applies only inside a rectangle (edges feathered by .006) and the holds only outside it. On the 3D view the rectangle is x .51–.655, y .69–.855 of the photo; on the reception photo it is x .35–.65, y .27–.86.
3. **Wall lights**: q mixes to the wall-lights-off photo. Where holds or doors were replaced, it mixes to the "wall lights off and holds stripped / doors closed" photo instead. Skipping this leaves ghosts of the holds.
4. **Cafe** and **Street lamps** multiply: q × (photo + .012) / (b + .012), blended by weight. So they work in any combination with the rest. Inside the door rectangle the multiply fades out with the door's weight, otherwise the closed doors pick up speckles.

### 8.3 Film

- Each clip is fetched and demuxed with mp4box in a worker, decoded with `VideoDecoder`, drawn at 1600 × 900 (1120 × 630 on small screens) and kept as JPEG blobs at quality .87. Two workers at a time, in the order 1, 2, 3, 4, 5, 0; a clip that is needed jumps the queue. Map frames by sorted timestamp.
- Around the playhead, `createImageBitmap` prepares 7 frames ahead in the direction of travel (cache of 40). Six reusable textures hold the latest frames so each is uploaded once.
- Each clip repeats one frame per second. Leave these frame numbers out of the sequence or the walk hitches: clip 0: 24, 49, 74, 99, 129; clip 1: 24, 129; clip 2: 24, 49, 74, 99, 129; clip 3: 24, 49, 74, 99, 129; clip 4: 129; clip 5: 24, 49, 74, 99, 129.
- The frame position is fractional: the two neighbouring frames are mixed, which keeps slow walking smooth at 120 Hz.
- If Lights is off while walking, the film gets a colour transform fitted to the wall-lights-off photos, new = M × colour + offset with M columns (0.791,0.024,-0.022,-0.305,0.503,-0.048,0.120,0.161,0.856) and offset (-0.044,-0.006,0.017) (dim, slightly cool; strongly yellow-orange pixels, red minus blue above about .6, are left alone so the cafe lamps and the orange panels keep glowing), fading in as you reach the front doors, so the dark follows you from room to room.
- On arrival the film hands over to the sharp photo over .2s. They show the same picture, so it only looks like focus settling.
- Photos are uploaded one at a time and only while standing still.

## 9. Movement

The position is one number from 0 (plan) to 6 (gear shop); whole numbers are the stops.

- **Going to a place** (tag, chip, tab, minimap, logo): first the look and the switches ease back (up to .45s), then the position moves with a soft start and stop, `mix(quadratic in-out, smoothstep, .55)`. One hop takes 3.5s; longer trips take `min(6.5, 2.1 × hops + .9)` seconds and pass through every room on the way.
- **W / Up and S / Down**: walk forward and back while held, easing to .34 stops per second. Released, the speed decays at rate 5, and within .16 of a stop you glide into it.
- **Wheel**: adds to the speed (`deltaY × .0011`, capped at .42). Walking starts from the 3D view too.
- **A / D, Left / Right**: look left and right at .42 frame widths per second.
- **Drag**: looks around 1.15 times the drag distance, limited to the edges of the photo, with an ease of rate 7. On the model views a drag tilts the picture slightly and springs back.
- **Mouse**: a small parallax of 1.2% horizontally and .8% vertically when settled.
- **Escape**: closes the box, then an open card, then returns to the 3D view.
- Passing between reception and the boulder cave switches Front door back on (open), so nobody walks through closed doors.
- If a needed clip is still decoding, wait and show the hint percentage.

Minimap path (position, x, y on the plan photo, heading in degrees, 0 = up), interpolated; looking around adds `look × 110` degrees:

| Position | x | y | Heading |
|---|---|---|---|
| 1.3 | 0.5 | 0.98 | 0 |
| 2 | 0.5 | 0.92 | 0 |
| 2.5 | 0.5 | 0.84 | 0 |
| 3 | 0.47 | 0.72 | 0 |
| 3.5 | 0.52 | 0.5 | 20 |
| 4 | 0.4 | 0.34 | 0 |
| 4.5 | 0.5 | 0.31 | 80 |
| 5 | 0.62 | 0.33 | 0 |
| 5.5 | 0.66 | 0.42 | 170 |
| 6 | 0.64 | 0.66 | 0 |

Draw only when something changed. Canvas resolution is CSS size × `min(devicePixelRatio, 1.5)`, or 2 on small screens.

## 10. Phones (820px and narrower)

- Logo 24px at 16, 18. Box button right 12, top 10, height 40. Tabs at left 12, top 60, height 42. Minimap at the right, top 60, 132 wide, 12px radius.
- Heading stays at the top (left 16, top 118) in every view: 46px, paragraph 15px, max 230px. No shade on phones either.
- Chips become separate 44px cream pills in a row that scrolls sideways at the bottom edge, with the current one scrolled to the middle. The switches become a second scrolling row of 44px pills above it, label and switch side by side.
- The hint reads "Drag to look around".
- Tapping a dot pans the photo to centre that item, and its card opens centred above it. Quantity buttons are 40px. The day pass panel spans the width with 12px margins.
- Respect `env(safe-area-inset-bottom)`.

## 11. Fallbacks and accessibility

- Without `VideoDecoder` or `OffscreenCanvas`, or with `prefers-reduced-motion: reduce`, no clips are loaded and the view cuts straight to the chosen photo. Every switch, pin and the box still work.
- Switches use `role="switch"` and `aria-checked`, tabs `aria-pressed`, chips `aria-current`; the heading is `aria-live="polite"`; focus ring is 2.5px charcoal, offset 3px.

## 12. Acceptance checks

- Turn any mix of the five switches off in the 3D view: no ghost holds, no colour fringes, no speckles on the closed doors, and the cafe lamps still glow in the dark if they are on.
- Click "Gear shop" from the 3D view: the roof lands, the camera goes through the glass doors, and passes the boulder cave, lead wall and training board without a cut.
- In the boulder cave, drag right: the shelf of rental shoes by the reception desk comes into view with its own dot.
- Switch Holds off: every climbing wall is bare plywood with bolt holes, and a card button reads "Reset Tuesday".
- Hold W from reception: you walk the whole route and the minimap dot follows.
- No dark gradient or shadow behind any text.
- No scrollbars or sideways overflow at any size.