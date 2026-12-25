# Maison Levain: an interactive walk through a Paris bakery

Build a full-screen, single-page interactive tour of a fictional Paris bakery, **Maison Levain**. It opens on a photoreal isometric dollhouse of the bakery with the roof off. Five switches change it live (lights, ovens, street lamps, fresh bread, front door). One click on a room drops the building's roof on, swoops to the street and walks the visitor in at eye level. From there they walk between five stops with W/S or the scroll wheel, look around by dragging or with A/D, tap dots on real products to fill a box, follow themselves on a minimap, or lift up into a top-down plan. Nothing on the page scrolls: it is one fixed canvas with interface on top. One HTML file, inline CSS and JS, no framework. The only external script is mp4box.js 0.5.2, loaded inside a worker to read video frames. Recreate it exactly as specified. A finished build is in `index.html` of this repository.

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
| `--cream` | `#FBF4E2` | text on photos, tags, box panel, knobs, dots, minimap cone |
| `--butter` | `#F1D58A` | count badge in the box button |
| `--paper` | `#F4E9CF` | page background, loader, minimap background |
| `--cocoa` | `#5A3418` | headings on cream, active tab and chip, switches that are on, buttons |
| `--ink` | `#2A1C12` | body text, button hover |
| `--line` | `rgba(90,52,24,.22)` | hairlines between rows |

Cards use `rgba(251,244,226,.95)`. Tint hover is `rgba(90,52,24,.1)`. The switch track when off is `rgba(90,52,24,.22)`.

## 3. Units

Every interface size is `calc(N * var(--u))`, N in design pixels at 1440 × 800. `--u: clamp(.86px, min(100vw/1440, 100vh/800), 1.35px)`. At 820px and narrower `--u: clamp(.9px, 100vw/400, 1.3px)`. UI easing everywhere: `cubic-bezier(.2,.7,.2,1)`. Cards have a 16u radius; every pill is 99px.

## 4. Assets (use these exact URLs)

Photos are WebP files in this repository, each in three widths: `<id>-3072.webp`, `<id>-1920.webp` (use it when the shorter screen side is under 700px) and `<id>-900.webp`. The URLs below are the 3072 versions; swap the number for the other widths. raw.githubusercontent.com sends open CORS headers, so the pictures can be WebGL textures and the clips can be fetched.

### 4.1 Photos

There are seven places ("nodes"), numbered 0 to 6. Every switch photo is pixel-aligned with its own base photo, so they can be blended.


**Node 0: Plan** (16:9 model shot on a plain cream backdrop)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/d9444395-3072.webp |

**Node 1: Bakery** (16:9 model shot on a plain cream backdrop)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/7f5b8a52-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/e3745cd5-3072.webp |
| Ovens off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/37ffd36f-3072.webp |
| Street lamps off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/982a6a95-3072.webp |
| Bread gone | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/7794d93a-3072.webp |
| Front door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/f92fc852-3072.webp |
| Lights off AND bread gone / door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/c6818ad7-3072.webp |

**Node 2: Front door** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/51b620b8-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/9faca571-3072.webp |
| Street lamps off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/f686155d-3072.webp |
| Front door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/c72535f6-3072.webp |
| Lights off AND bread gone / door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/f1b31b83-3072.webp |

**Node 3: Counter** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/0d417cbb-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/52d09a4d-3072.webp |
| Bread gone | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/223e1481-3072.webp |
| Lights off AND bread gone / door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/d893d190-3072.webp |

**Node 4: Window seat** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/e0573fc2-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/92c5acb2-3072.webp |

**Node 5: Dough room** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/22452ba0-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/3ccd6bd1-3072.webp |
| Ovens off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/fcda6afa-3072.webp |

**Node 6: Ovens** (ultra-wide 21:9 eye-level photo, 3840 × 1648)

| State | URL |
|---|---|
| Base (everything on) | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/0ee18b8a-3072.webp |
| Lights off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/f9c276cf-3072.webp |
| Ovens off | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/269d2d42-3072.webp |
| Bread gone | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/0b94fd63-3072.webp |
| Lights off AND bread gone / door closed | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/323e6e42-3072.webp |

### 4.2 Walk clips

Six H.264 clips, 1920 × 1080, 25 fps, 130 frames, no sound. Clip i joins node i to node i+1: its first frame is node i and its last frame is node i+1. Played backwards it walks back.

| Clip | What happens | URL |
|---|---|---|
| 0 | Plan to 3D view: the camera starts straight above the roofless model, then tilts and lowers to the three-quarter view | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/f8a21ef4.mp4 |
| 1 | 3D view to front door: the stone upper floors and zinc roof come down like a lid and land on the model, the camera swoops to street level, autumn trees slide in, it stops square to the open door | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/7e95259f.mp4 |
| 2 | Front door to counter: glides through the open door and stops facing the marble counter | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/b1716cde.mp4 |
| 3 | Counter to window seat: turns left past the blossom and stops at the arched window and bistro table | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/37f8b042.mp4 |
| 4 | Window seat to dough room: turns right through the doorway to the end of the long oak table | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/58d3d019.mp4 |
| 5 | Dough room to ovens: moves along the table, through the wide doorway, up to the deck oven | https://raw.githubusercontent.com/Motionsites-AI/bakery-tour/main/assets/4b17baf4.mp4 |

Playback tables (17 evenly spaced points, linear between them) that even out each clip so it never sits still at its end. Input is progress along the hop, output is the fraction of the clip's frames:

| Clip | Table |
|---|---|
| 0 | 0.0, 0.0752, 0.1355, 0.1923, 0.2465, 0.2988, 0.3509, 0.4037, 0.4558, 0.507, 0.5584, 0.6109, 0.664, 0.7185, 0.7787, 0.8596, 1.0 |
| 1 | 0.0, 0.0864, 0.1572, 0.2316, 0.3049, 0.3635, 0.415, 0.4637, 0.5114, 0.5587, 0.6061, 0.6539, 0.7027, 0.7532, 0.8074, 0.8697, 1.0 |
| 2 | 0.0, 0.058, 0.1126, 0.1657, 0.2189, 0.2717, 0.3237, 0.3766, 0.4318, 0.4876, 0.5429, 0.6, 0.6596, 0.7196, 0.7832, 0.8607, 1.0 |
| 3 | 0.0, 0.0679, 0.13, 0.1908, 0.2496, 0.3064, 0.363, 0.4199, 0.4757, 0.5312, 0.5882, 0.6454, 0.7024, 0.7619, 0.8255, 0.894, 1.0 |
| 4 | 0.0, 0.0623, 0.1181, 0.1718, 0.2244, 0.2761, 0.3276, 0.3803, 0.4349, 0.4916, 0.5493, 0.6068, 0.6635, 0.7213, 0.7869, 0.8668, 1.0 |
| 5 | 0.0, 0.0658, 0.124, 0.1803, 0.2353, 0.2884, 0.3416, 0.3963, 0.4511, 0.505, 0.5597, 0.617, 0.6757, 0.7362, 0.804, 0.8829, 1.0 |

Library (worker only): `https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js`

## 5. Layers, back to front

1. `canvas` fixed, full viewport, `touch-action: none`, cursor grab / grabbing.
2. `.shade`, pointer-events none, opacity 0 in the model views and 1 while walking (.5s). Three gradients: radial 52% × 88% at (0, 72%) from `rgba(38,20,8,.74)` through `.4` at 45% to clear; top to 24% from `.5`; bottom to 20% from `.36`.
3. Pins (z 4; an open pin goes to 8).
4. Interface (z 5), the box panel (z 12), the loader (z 30).

`body.walk` is set whenever the position is above 1.3. It turns the logo, heading and text cream with `text-shadow: 0 2px 22px rgba(30,16,6,.55)`, shows the shade and shows the minimap.

## 6. Interface (positions in u)

- **Logo** "Maison Levain": left 40, top 26, size 34, stretch 72%. Click returns to the 3D view.
- **View tabs** (centred, top 22, height 44, 4 padding, cream card pill): "3D view", "Walk", "Plan". Size 14.5, padding 0 22. The active one is cocoa with cream text. Walk goes to the last room visited, the front door at first.
- **Box button** (right 40, top 22, height 44, cocoa pill, cream text): "Your box" and a 28 round butter badge with the count in tabular numerals. The badge pops to 1.35 and back over .45s on each add.
- **Heading** (left 40, top 96, width 330): an h1 at size 74 and a paragraph at 17.5/1.32, max 275 wide, 12 below. While walking it moves to the lower left, its bottom edge at `142 + 42 × (number of visible switches)`, so it sits directly above the switch panel. When the place changes, the heading and then the paragraph (.07s later) come in from .35em lower, blur 6px and opacity 0, over .6s.
- **Switch panel** (left 40, bottom 104, width 228, padding 8 16, cream card): rows 42 high, Figtree 600 at 15.5, hairlines between them, each a `role="switch"` button with a 40 × 23 track and a 17 knob that slides 17 over .35s. Only the switches that affect the current place are shown. The plan has none.
- **Room chips** (centred, bottom 28, cream pill, 5 padding, 6 gap): "Front door", "Counter", "Window seat", "Dough room", "Ovens". Height 40, padding 0 20, size 14.5; the current one is cocoa with cream text.
- **Hint** (centred, bottom 92, `rgba(42,28,18,.72)` pill, cream text 14.5): a cream key cap "WASD" then "to walk. Drag to look around." Shown while walking until the visitor has dragged or used keys or the wheel three times. If a clip is not decoded yet it reads "Opening the way 43%" without the key cap.
- **Minimap** (right 40, top 84, width 248, ratio 3:2, 16 radius): the plan photo at w=900, cropped to the rectangle x 0.133, y 0.065, width 0.734, height 0.87 of the picture. On top, an SVG (viewBox 300 × 200) with a cocoa dot (radius 8.5, cream 3.5 outline) and a cream 78% view cone (`M0 0 L-26 -46 A53 53 0 0 1 26 -46Z`). Clicking it opens the plan.
- **Loader**: full-screen paper colour with "Maison Levain" at `clamp(44px,9vw,130px)`, filled left to right from 16% cocoa to solid cocoa as it loads, then wiped upward (`clip-path: inset(0 0 100% 0)`, .7s, `cubic-bezier(.7,0,.2,1)`). It leaves as soon as the 3D photo and the fonts are ready; everything else loads behind.

## 7. Copy

| Node | Heading | Paragraph | Switches |
|---|---|---|---|
| 0 Plan | The plan | One door, four rooms. Pick a room and walk in. | none |
| 1 Bakery | The bakery | Roof off, ovens on. Flip a switch, or pick a room and walk in. | Lights, Ovens, Street lamps, Fresh bread, Front door |
| 2 Front door | Front door | Ovens on at five, door open at seven. Closed on Mondays. | Lights, Street lamps, Front door |
| 3 Counter | Counter | Warm at seven, gone by noon. Tap a dot to fill your box. | Lights, Fresh bread |
| 4 Window seat | Window seat | Grab it early. Stay until the last croissant is gone. | Lights |
| 5 Dough room | Dough room | Three days of patience on one oak table. | Lights, Ovens |
| 6 Ovens | Ovens | Three decks of stone. On at five, every morning. | Lights, Ovens, Fresh bread |

### Pins

Positions are fractions of the 16:9 frame (0,0 top left; 1,1 bottom right). Values outside 0–1 sit in the wider part of the photo and appear when the visitor looks around.

| Node | Type | x, y | Title | Text | Price |
|---|---|---|---|---|---|
| Plan | room tag | 0.481, 0.835 | Front door | walks to that room | |
| Plan | room tag | 0.590, 0.655 | Counter | walks to that room | |
| Plan | room tag | 0.350, 0.655 | Window seat | walks to that room | |
| Plan | room tag | 0.385, 0.275 | Dough room | walks to that room | |
| Plan | room tag | 0.635, 0.330 | Ovens | walks to that room | |
| Bakery | room tag | 0.405, 0.800 | Front door | walks to that room | |
| Bakery | room tag | 0.585, 0.490 | Counter | walks to that room | |
| Bakery | room tag | 0.315, 0.445 | Window seat | walks to that room | |
| Bakery | room tag | 0.420, 0.290 | Dough room | walks to that room | |
| Bakery | room tag | 0.690, 0.270 | Ovens | walks to that room | |
| Front door | room tag | 0.461, 0.620 | Counter | walks to that room | |
| Front door | dot | 0.914, 0.565 | Open at seven | Tuesday to Sunday, 7:00 to 18:00. The lamp goes off when the door opens. |  |
| Front door | dot | 1.079, 0.827 | The morning round | Two baskets of bread go out to the neighbours before eight. |  |
| Counter | dot | 0.400, 0.309 | Country loaf | Naturally leavened, with a dark crust and an open crumb. | €6.50 |
| Counter | dot | 0.650, 0.446 | Croissant | Buttery, flaky and richly layered. Our signature. | €3.20 |
| Counter | dot | 0.793, 0.576 | Canelé | A caramelized shell and a soft, custardy centre. | €3.00 |
| Counter | dot | 0.771, 0.364 | Baguette | Crisp crust, creamy crumb, best before lunch. | €2.80 |
| Counter | dot | 1.031, 0.446 | Café crème | Rich espresso with steamed milk and light foam. | €3.80 |
| Window seat | dot | 0.486, 0.647 | Coffee and croissant | One café crème, one warm croissant, one hour of nothing. | €6.50 |
| Window seat | dot | -0.029, 0.674 | The long bench | Room for six, or for two and a newspaper. |  |
| Window seat | room tag | 0.879, 0.500 | Dough room | walks to that room | |
| Dough room | dot | 0.521, 0.642 | 72 hours | A long, cool rise gives the dough its flavour and its light texture. |  |
| Dough room | dot | 0.093, 0.353 | Cane baskets | Each loaf rests overnight in its own basket. That leaves the rings on the crust. |  |
| Dough room | dot | 0.929, 0.500 | 27 layers | Dough and butter, rolled and folded three times over. |  |
| Dough room | room tag | 0.514, 0.300 | Ovens | walks to that room | |
| Ovens | dot | 0.500, 0.571 | 212 °C | Hot stone below, steam for the first ten minutes, then a dry, dark finish. |  |
| Ovens | dot | 0.079, 0.456 | Baguette | Straight off the rack, still crackling. | €2.80 |
| Ovens | dot | 1.050, 0.593 | Croissant | From the six o’clock tray. Mind the steam. | €3.20 |

- **Room tag**: cream pill, height 32, padding 0 14, cocoa text 13.5, shadow `0 3px 14px rgba(60,34,14,.22)`; hover inverts to cocoa.
- **Dot**: 44px hit area, a 26 cream circle with a 4.5-radius cocoa centre, shadow `0 2px 12px rgba(30,16,6,.45)`, scales to 1.22 on hover and when open.
- **Pop card**: 268 wide, padding 18 20, shadow `0 10px 34px rgba(30,16,6,.28)`; title 31 (stretch 69%), text 15.5/1.32, then a row with the price (Archivo 800, 22) and an "Add to box" cocoa pill. It opens from the dot's corner (scale .92 to 1 over .35s), up and to the right by default, to the left when the dot is past 62% of the width, downward when the dot is in the top 36%. One card open at a time; clicking the scene, walking or Escape closes it.
- Pins only show once the view has settled, and follow the photo as it pans.
- The button says "Added" for .9s after a click. When the Fresh bread switch is off, every button is disabled and reads "Back at seven".

### Box panel

Right 40, top 78, width 340, padding 22 24 24, solid cream, shadow `0 14px 44px rgba(30,16,6,.28)`; slides down 10px over .4s.
- Empty: "Still empty." / "Walk to the counter and tap a dot on anything that looks good." / button "Go to the counter" (closes the panel and walks there).
- With items: "Your box", rows 50 high with name, − quantity +, line total; a "Total" row in Archivo 800 at 19; button "Set aside for 7:00".
- After that button: "See you at seven." / "Your box is set aside on the counter until 10:00. This is a demo, so nothing was ordered." and the box empties.

## 8. The scene (WebGL 1, one full-screen triangle)

### 8.1 Coordinates

Everything is measured in a 16:9 frame, the same frame the clips use. Nodes 0 and 1 fill it exactly. The wide room photos contain it as a centred crop: x from .15 to .85 and y from .04126 to .95876 of the photo. So a photo's centre crop and the film's end frame line up, and the extra photo at the sides is what you see when you look around.

- Frame width on screen: cover (`max(W, H × 16/9)`). The plan is drawn at 90% of cover. On tall or narrow windows nodes 0 and 1 shrink so the whole model fits: `min(cover, W / .66)` up to 820px wide, `W / .8` above.
- On desktop the model views are shifted right to clear the interface: the camera centre moves by −.045 of the frame at node 1 and −.05 at node 0, easing to 0 at node 2.
- Outside the frame, the edge colour is stretched and blended to rgb(.955, .91, .82) over .14 of a frame, so the backdrop never ends.

### 8.2 Combining the switches

Each switch has a weight from 0 (on, the default) to 1 (off) that eases toward its target (rate 7 per second in, 9 out). For each pixel, with b = base:

1. Start with q = b.
2. **Fresh bread** and **Front door** replace pixels: q mixes to that photo by its weight. On the 3D view the door applies only inside the rectangle x .365–.44, y .60–.83 (edges feathered by .006) and the bread only outside it. At the front door node the door applies everywhere.
3. **Lights**: q mixes to the lights-off photo. Where bread or door were replaced, it mixes to the "lights off and bread gone / door closed" photo instead. Skipping this leaves ghosts of the bread.
4. **Ovens** and **Street lamps** multiply: q × (photo + .012) / (b + .012), blended by weight. So they work in any combination with the rest.

### 8.3 Film

- Each clip is fetched and demuxed with mp4box in a worker, decoded with `VideoDecoder`, drawn at 1600 × 900 (1120 × 630 on small screens) and kept as JPEG blobs at quality .87. Two workers at a time, in the order 1, 2, 3, 4, 5, 0; a clip that is needed jumps the queue. Map frames by sorted timestamp.
- Around the playhead, `createImageBitmap` prepares 7 frames ahead in the direction of travel (cache of 40). Six reusable textures hold the latest frames so each is uploaded once.
- The frame position is fractional: the two neighbouring frames are mixed, which keeps slow walking smooth at 120 Hz.
- If Lights is off while walking, the film is multiplied by rgb(.42, .5, .66), fading in and out at rate 8, so the dark follows you from room to room.
- On arrival the film hands over to the sharp photo over .2s. They show the same picture, so it only looks like focus settling.
- Photos are uploaded one at a time and only while standing still.

## 9. Movement

The position is one number from 0 (plan) to 6 (ovens); whole numbers are the stops.

- **Going to a place** (tag, chip, tab, minimap, logo): first the look and the switches ease back (up to .45s), then the position moves with a soft start and stop, `mix(quadratic in-out, smoothstep, .55)`. One hop takes 3.5s; longer trips take `min(6.5, 2.1 × hops + .9)` seconds and pass through every room on the way.
- **W / Up and S / Down**: walk forward and back while held, easing to .34 stops per second. Released, the speed decays at rate 5, and within .16 of a stop you glide into it.
- **Wheel**: adds to the speed (`deltaY × .0011`, capped at .42). Walking starts from the 3D view too.
- **A / D, Left / Right**: look left and right at .42 frame widths per second.
- **Drag**: looks around 1.15 times the drag distance, limited to the edges of the photo, with an ease of rate 7. On the model views a drag tilts the picture slightly and springs back.
- **Mouse**: a small parallax of 1.2% horizontally and .8% vertically when settled.
- **Escape**: closes the box, then an open card, then returns to the 3D view.
- Passing between the front door and the counter switches Front door back on, so nobody walks through a closed door.
- If a needed clip is still decoding, wait and show the hint percentage.

Minimap path (position, x, y on the plan photo, heading in degrees, 0 = up), interpolated; looking around adds `look × 110` degrees:

| Position | x | y | Heading |
|---|---|---|---|
| 1.3 | 0.481 | 0.93 | 0 |
| 2 | 0.481 | 0.87 | 0 |
| 2.5 | 0.481 | 0.8 | 0 |
| 3 | 0.555 | 0.735 | 0 |
| 3.35 | 0.5 | 0.7 | -50 |
| 3.7 | 0.45 | 0.62 | -90 |
| 4 | 0.405 | 0.6 | -90 |
| 4.5 | 0.415 | 0.5 | 0 |
| 5 | 0.37 | 0.455 | 35 |
| 5.5 | 0.47 | 0.385 | 75 |
| 6 | 0.64 | 0.365 | 0 |

Draw only when something changed. Canvas resolution is CSS size × `min(devicePixelRatio, 1.5)`, or 2 on small screens.

## 10. Phones (820px and narrower)

- Logo 24px at 16, 18. Box button right 12, top 10, height 40. Tabs at left 12, top 60, height 42. Minimap at the right, top 60, 132 wide, 12px radius.
- Heading stays at the top (left 16, top 118) in every view: 46px, paragraph 15px, max 230px. The shade becomes a dark band from the top (`.72` to clear at 40%) and a light one at the bottom.
- Chips become separate 44px cream pills in a row that scrolls sideways at the bottom edge, with the current one scrolled to the middle. The switches become a second scrolling row of 44px pills above it, label and switch side by side.
- The hint reads "Drag to look around".
- Tapping a dot pans the photo to centre that item, and its card opens centred above it. Quantity buttons are 40px. The box panel spans the width with 12px margins.
- Respect `env(safe-area-inset-bottom)`.

## 11. Fallbacks and accessibility

- Without `VideoDecoder` or `OffscreenCanvas`, or with `prefers-reduced-motion: reduce`, no clips are loaded and the view cuts straight to the chosen photo. Every switch, pin and the box still work.
- Switches use `role="switch"` and `aria-checked`, tabs `aria-pressed`, chips `aria-current`; the heading is `aria-live="polite"`; focus ring is 2.5px cocoa, offset 3px.

## 12. Acceptance checks

- Turn any mix of the five switches off in the 3D view: no ghost bread, no colour fringes, and the ovens still glow in the dark if they are on.
- Click "Ovens" from the 3D view: the roof lands, the camera goes through the door, and passes the counter, window seat and dough room without a cut.
- At the counter, drag left: the coffee machine comes into view with its own dot.
- Switch Fresh bread off, open the croissant card: the button reads "Back at seven".
- Hold W from the front door: you walk the whole route and the minimap dot follows.
- No scrollbars or sideways overflow at any size.