# Torvane: Full Throttle, a jet ski ride over giant waves in real-time 3D

Build a one-screen hero for a fictional jet ski riding brand called **Torvane**. The whole screen is one live three.js scene: a rider on a white and yellow jet ski runs at a train of giant turquoise waves, carves up each face, flies over the top, does a trick, lands behind the wave and heads for the next one. It never ends and never repeats the same ride twice in a row. Over the water sit a small wordmark, three text links, the headline **"Full Throttle"**, a yellow **Play** pill and one line of copy.

Press **Play** and the interface steps aside: the visitor steers the jet ski with the arrow keys or by dragging. **Back** (or Escape) returns to the automatic ride and the hero.

There is **no video and no pre-rendered animation**. The water, foam, spray, wake, camera, rider poses and tricks are all calculated live. Build it as described: every element, colour, size, position, font, asset and motion value.

---

## 1. Tech and structure

- One HTML page, inline CSS, one ES module. **three.js 0.170.0** through an import map: `three` → `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js`, `three/addons/` → `https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/`.
- Addons: `GLTFLoader` and `MeshoptDecoder` (call `setMeshoptDecoder`).
- `<html lang="en">`, title **"Torvane: Full Throttle"**, viewport `width=device-width,initial-scale=1,viewport-fit=cover`, theme colour `#0b2f4a`, description "Open the gas and leave the water. A jet ski ride on a giant wave, live in your browser."
- Favicon: inline SVG, 32×32, rounded square (radius 9) in `#0b2f4a` with a yellow `#f2c230` curling-wave shape.
- The page itself never scrolls: `html, body { height:100%; overflow:hidden; background:#0b2f4a }`.

**Body order**
1. `<canvas>`: fixed, full screen, `touch-action:none`, `tabindex="-1"`, aria-label "A rider on a jet ski racing along a giant breaking wave".
2. An interface wrapper holding the header, the main block and the two menu panels.
3. The **Back** button.
4. The steering hint (`aria-live="polite"`).

## 2. Assets

| Asset | URL | Use |
|---|---|---|
| Sky, 2048×1360 (blue sky, thin cirrus, warm cumulus along the horizon) | `https://motionsites-ai.github.io/big-wave-rider/assets/sky.webp` | Sky dome and every water reflection |
| Coast, 2048×1360 (green volcanic headland on flat magenta `#FF00FF`) | `https://motionsites-ai.github.io/big-wave-rider/assets/coast.webp` | Cut the strip from y 700 to y 990 (2048×290) on a canvas and key out the magenta: `k = min(r,b) − g`; alpha = 1 − smoothstep(15, 82, k); where k > 0 subtract k from red and blue |
| Rider model (athletic figure in an A-pose, black wetsuit with yellow panels, black cap with a yellow band) | `https://motionsites-ai.github.io/big-wave-rider/assets/rider.glb` | Simplify to 25,000 triangles, 1024 px WebP textures (base colour lifted: ×1.18 + 12), meshopt: **334 KB**. Give it the skeleton in section 9 |
| Jet ski model (white hull, yellow panels, black seat and handlebars) | `https://motionsites-ai.github.io/big-wave-rider/assets/jet-ski.glb` | Simplify to 22,500 triangles, 1024 px WebP textures, meshopt: **361 KB**. Scaled ×1.22 |
| Mona Sans, ExtraBold 800, expanded width 125% | Google Fonts: `https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@125,800&display=block` (latin woff2) | Headline only |
| Figtree, variable 300–900 | Google Fonts: `https://fonts.googleapis.com/css2?family=Figtree:wght@300..900&display=block` (latin woff2) | Everything else |

The two models at these links are already simplified and compressed as described. `font-display:block`.

## 3. Colours

| Token | Value | Use |
|---|---|---|
| ink | `#0b2f4a` | Page background, text on yellow and on panels |
| sun | `#f2c230` | Play button, chosen menu row, focus ring |
| sun hover | `#ffd64d` | Play on hover |
| white | `#ffffff` | All text over the water |
| glass | `rgb(8 38 62 / .5)`, hover `.8`; hint `.55` | Back button and hint |
| panel | `rgb(255 255 255 / .94)`, row hover `#e6eef3` | Menus |
| Crew dots | Ines `#f2c230`, Teo `#ee4f2e`, Mika `#2fb3a6` | Menu swatches |
| Crew paint | Ines `#ffb01a`, Teo `#ff3d1c`, Mika `#1fc9b4` | Tint on suit and hull |

## 4. Layout (1440×900 design)

One design unit: `--u = min(100vw/1440, 100vh/900)`. Every number below is in these units unless it says px. Body text: Figtree 500, `max(15px, 24u)`, line-height 1.2.

| Element | Text | Position and style |
|---|---|---|
| Header | | fixed, top 26, left and right 45, space-between, centred vertically, z 2 |
| Wordmark | **Torvane** | Figtree 700, `max(22px, 34u)`, tracking −0.035em, line-height 1, shadow `0 1px 16px rgb(4 40 66/.55)` |
| Links | **Ride**, **Spots**, **Crew** | gap 54, padding 8px 0, shadow `0 1px 10px rgb(8 40 70/.35)`. A 2px underline 4px above the bottom edge grows from the left on hover and while its menu is open (scaleX 0 → 1, .45 s) |
| Headline | **Full Throttle** | bottom right: right 36, bottom 150. Mona Sans 800 expanded, 112u, line-height .9, tracking −0.034em, one line, shadow `0 2px 34px rgb(4 34 58/.5), 0 0 4px rgb(4 34 58/.12)` |
| Play | **Play** + filled rounded triangle | left `100vw − 711u` (its left edge lines up with the F), bottom 63, height 71 (min 52px), padding 0 45, pill, sun yellow, ink text, Figtree 600, `max(20px, 34u)`, tracking −0.02em, gap .5em, icon .78em high (22×26 viewBox) |
| Copy | **Open the gas and leave the water.** | bottom left: left 45, bottom 68, `max(16px, 26.5u)`, tracking −0.012em, shadow `0 1px 14px rgb(4 26 44/.6)` |
| Menu panel | see section 11 | fixed, top `84u + 6px`, right 45, width `max(270px, 340u)`, padding 10px, radius 26px |
| Back | chevron + **Back** | fixed, left 45, top 24, padding .6em 1em .6em .8em, pill, `max(15px, 20u)`, gap .45em, chevron .8em high, stroke 3 |
| Hint | **← → Steer** and **↑ Throttle** (keys drawn as small rounded squares); on touch **← Drag to steer →** | fixed, centred, bottom `max(24px, 44u)`, gap 1.5em, padding .75em 1.3em, pill, `max(14px, 19u)`. Keys: min 1.7em square, radius .45em, `rgb(255 255 255/.18)`, weight 600, .9em |

Focus ring: 2px sun yellow, offset 6px, radius 8px.

**Phones held sideways** (`max-height:480px` and landscape): headline 150u, bottom 210u, right 22px. Play: right 22px, bottom 46u, min height 44px, 18px text, padding 0 24px. Header top 14px, sides 22px, link gap 24px. Copy left 22px, bottom 74u. Back 12px/22px. Panel top 56px, right 22px, rows 9px 14px.

**Phones and tablets held upright** (`max-aspect-ratio: 9/10`): the unit becomes `100vw/768`. Header sides `max(20px, 40u)`, top `max(16px, 28u)`; wordmark `max(23px, 34u)`; link gap `max(18px, 38u)`, links `max(16px, 23u)`. Everything stacks at the bottom left, starting `max(20px, 40u)` from the edge: copy (`max(16px, 24u)`) at the very bottom, Play 20px above it (height `max(56px, 72u)`, padding `max(30px, 42u)`, text `max(22px, 32u)`), and the headline 24px above Play in **two lines** ("Full" / "Throttle"), 15.6vw, line-height .86. Back: left `max(16px, 36u)`, top `max(14px, 26u)`. Panel: top `max(62px, 94u)`, right `max(16px, 36u)`. The camera also changes (section 8), so the rider stays whole and above the text.

## 5. The waves

Metric world: x runs across the waves (they arrive from −x), y is up, z runs along the crests. The view travels with the rider in z. Seconds everywhere, physics at a fixed 1/120 s step.

**Cross-section.** One closed profile, 19 matching points from the back of the wave, over the lip, down the face to the flat water in front, in wave heights. Five poses that morph into each other:

- **0, open face:** (−6.25,0) (−3.7,.04) (−2.6,.2) (−1.5,.58) (−.8,.86) (−.35,.97) (−.2,.99) (−.09,.985) (0,.965) (.05,.93) (.1,.88) (.17,.79) (.28,.63) (.46,.41) (.76,.19) (1.2,.04) (1.95,−.02) (3.1,0) (6.25,0)
- **1, lip pitching:** (−6.25,0) (−3.7,.04) (−2.4,.2) (−1.35,.6) (−.68,.89) (−.22,1) (0,1.01) (.2,.96) (.38,.84) (.27,.86) (.1,.85) (0,.76) (−.02,.58) (.1,.33) (.4,.1) (.9,−.03) (1.75,−.02) (3.1,0) (6.25,0)
- **2, barrel:** (−6.25,0) (−3.7,.04) (−2.3,.19) (−1.3,.57) (−.66,.86) (−.16,.99) (.26,.96) (.72,.7) (1,.05) (.88,.26) (.62,.62) (.22,.82) (−.12,.68) (−.16,.37) (.08,.08) (.5,−.04) (1.4,−.02) (3.1,0) (6.25,0)
- **3, collapsing:** (−6.25,0) (−3.7,.03) (−2.3,.15) (−1.35,.4) (−.75,.6) (−.2,.69) (.3,.62) (.76,.42) (1.08,.08) (.98,.1) (.82,.14) (.55,.16) (.3,.12) (.34,.03) (.55,−.04) (.95,−.05) (1.6,−.02) (3.1,0) (6.25,0)
- **4, whitewater:** (−6.25,0) (−3.7,.02) (−2.3,.07) (−1.35,.15) (−.75,.21) (−.2,.24) (.3,.22) (.76,.15) (1.1,.02) (1.02,.03) (.9,.04) (.7,.04) (.5,.02) (.55,−.02) (.75,−.05) (1.05,−.05) (1.65,−.02) (3.1,0) (6.25,0)

Interpolate with Catmull-Rom splines in both directions into a 128 (along the profile) × 64 (pose 0–4) float texture that stores x, y and arc length. The same table drives the GPU mesh and the rider's physics, so the hull always sits exactly on the visible water. Stretch both ends to one common pattern length of 14 wave heights, so the water pattern runs on from one wave into the next.

**Wave train.** Five copies: the one being ridden, three still coming and one behind, **12.5 wave heights apart**. Default height **13 m**. With d = distance to the wave in metres (scaled to a 13 m wave):
- height = (.36 + .64·(1 − smoothstep(45, 215, d))) while it approaches, falling by 55% over 20–135 m once it has passed. It really rises in front of the rider and sinks behind.
- the breaking amount fades in from 190 m to 70 m.

**Breaking along the crest.** Pose number at distance a along the crest (plus a slow wobble 2.6·sin(.0368z + .5t) + 1.4·sin(.0859z − .8t)): `.4·ss(−70,5,a) + .6·ss(2,34,a) + ss(22,60,a) + ss(56,96,a) + ss(84,128,a)`, limited by each ride's own cap. Side −1 or 1 decides which way it breaks.

**Crest height** varies along z: × (1 + .13·sin(.0184z + 2.3φ) + .07·sin(.0368z + φ) + .045·sin(.0859z − 1.3φ)), minus an optional shoulder that drops away between 15 and 210 m on one side, and half height far out (400–1500 m).

**Swell** on top: five sines with amplitudes .5, .34, .16, .5, .4 m, all periodic over 1024 m, full strength on flat water and 25% on the face.

The water itself moves towards the camera at **7.5 m/s**.

## 6. Water, sky and light

**Noise.** One 512×512 tileable texture made in code: RG = slope, B = height (six octaves, 4–128 cells, falloff .53), A = foam cells (Voronoi edges at 14 and 31 cells, weights .62/.38, warped by the height).

**Water shader** (linear light):
- Body colour: deep `(.0022,.021,.056)` at the foot → mid `(.004,.088,.135)` → lit `(.008,.27,.27)` → bright `(.07,.58,.45)` near the top, where the sun shines through the thin wall. The through-light is `max(dot(−view, sun − .25y), 0)²`.
- Ripples are round on flat water and pulled into **long streaks up the face**. Streak contrast on the face fades from 14 to 95 m, so distant waves stay smooth.
- Reflection: Fresnel .02 + .98(1−n·v)⁵, blurred sky, never above 62%. Inside a barrel it reflects green water instead of sky.
- Sun glitter: exponent 260 on flat water, 90 on the face, colour (1,.86,.64). It draws the bright path on the sea.
- Foam, only calculated where there is some: the lip line, a thin veil below it, the foam ball inside the barrel, whitewater, the impact line, thin streaks on the face and loose patches on the flats. It is a lace of cells, not a white fill; lit warm white (1.05,.97,.86) in the sun and blue-grey (.42,.6,.7) in shade.
- Soft contact shadow under the craft, growing and fading with height.
- From 120 to 2600 m the water blends towards the horizon colour.

**Sky:** an inside-out sphere reading the sky picture by azimuth (mirrored, scale .86) and elevation, drifting slowly (.0012 per second), deepening to `(.02,.125,.36)` overhead. Sun direction **(−.86, .5, −.1)**: four glow lobes (exponents 1400, 260, 40, 6), warm (1,.82,.55).

**Coast:** the cut-out strip on a curved band 1250 m wide and 177 m high, 1500 m away, once at each side (azimuth .02 and −3.02, the second mirrored), tinted (.72,.78,.84).

**Lights on the rider and craft:** sun `#ffe2b8` 3.6, front fill `#ffeeda` 2.1 from (3,4,6), hemisphere `#a9d2f5` / `#1a6a78` 2.3, environment map from the sky at .55. Suit roughness .82, hull .3, no metal.

**Finishing pass:** edge smoothing (FXAA style), soft highlight roll-off above .72, sRGB, a light S-curve (22%), water drops on the lens and a short white veil on take-off and landing.

## 7. The ride

**Riding.** Speed 22.5 + 10·throttle m/s, smoothed. Heading: 0 = along the crest to the right, 1.57 = straight at the wave, 3.14 = along it to the left. The hull follows the water's slope and leans −.3 rad per rad/s of turn, nose up .09.

**Take-off** at the crest (profile position .4–.566): upward speed (6.5 + 4·smoothstep(4,17,climb))·pop, forward speed 92% of the climb plus the water's 7.5 m/s, gravity **18 m/s²**. The climbing speed fades over the first tenth of a second, so there is no jerk. The rotation it had on the wave carries on and dies away. **Landing** behind the wave: the hull sinks and bobs back like a spring (stiffness 150, damping 21), with a big burst of spray. One wave takes about **5.2 s**.

**Eight different rides.** `run` = heading on the way in, `weave` = S-turn size and `beat` its speed, `plan` = turns on the face as [seconds, heading], `up` = heading over the top.

| # | run | weave / beat | plan | up | size | pop | throttle | in the air | cap | shoulder | camera |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | .82 | .3 / 3.4 | [.42, .16] | 1.45 | 1 | 1 | .75 | one flat spin | 4 (full barrel) | 0 | low beside the wall |
| 1 | 1.5 | .9 / 2.7 | – | 1.3 | 1 | 1.1 | .8 | backflip | .75 | .3 | behind, +1.2 m |
| 2 | .8 | .35 / 2.2 | [.4,.35] [.55,−.42] [.5,.5] [.4,−.25] | 1.3 | 1.08 | .95 | .95 | spin the other way | 4 | 0 | low, +1.8 m |
| 3 | 1.35 | .5 / 3.6 | – | 1.57 | 1.16 | 1.25 | 1 | whip 1.25 rad and back | .8 | .35 | behind, +3.4 m |
| 4 | .9 | .6 / 3 | [.7, .1] | 1.15 | .95 | 1.05 | .75 | barrel roll | .7 | .5 | half low, −1 m |
| 5 | 1.05 | .6 / 2.4 | [.35,1.2] [.75,−.48] [.3,.2] | 1.45 | 1.1 | 1.2 | .85 | double spin | 4 | .1 | low, +.6 m |
| 6 | 1.4 | .9 / 3.3 | – | 1.05 | .72 | .8 | .7 | whip −.8 | .6 | .2 | behind, −1.6 m |
| 7 | 1.1 | .6 / 2.6 | [.5,.15] [.8,2.95] [.25,2.3] | 1.8 | 1.04 | 1 | .8 | one spin | .85 | .15 | slightly low, +1 m |

Rules: ride 0 always comes first. After that the order is shuffled every round and no ride returns within three waves. **Every second wave is mirrored** (left becomes right, spins reverse, it breaks the other way). Each wave gets its own crest shape and small random changes (weave and beat ±15%, size ±6%).

**Opening.** On load the simulation runs on hidden until the rider is about a quarter of the way up the first breaking wave with the barrel open beside them. That is the first picture anyone sees; the jump comes under a second later.

## 8. Camera

- Field of view 57° (66° upright, 50° when wider than 2:1). It follows 8.6 m behind (11 m upright), plus .12 m per m/s above 26 and the ride's own distance.
- **It turns later and less than the rider** (70% of the heading, smoothing 1.7 per second; in play 100%, 2.7), so the jet ski sweeps left and right across the picture between about 16% and 59% of the width instead of sitting in the middle.
- On barrel rides it drops low beside the wall and looks along it.
- Resting frame: rider at 38% across and 64% down (centre when playing or upright). In the air it rises to 48% and the camera climbs with the jump, looking down at the landing from about 3 m above.
- It is critically damped in height, stays at least 1.5 m above the water and pushes itself up when a wave comes under it. It leans up to a few degrees into the turns.
- On wide screens the rider's height is limited so the craft never covers the headline or Play. On upright screens the rider stays in the upper part, above the text.

## 9. Rider

**Skeleton** (17 main joints plus finger joints; positions in the 1.8-unit tall model): hips (0,.05), spine (0,.22), chest (0,.42), neck (0,.66), head (0,.745), arms (±.17,.55), forearms (±.31,.293), hands (±.415,.078), thighs (±.095,.02), shins (±.15,−.39), feet (±.185,−.82), and two finger joints per hand .09 and .14 further on. Depth = the middle of the mesh at each joint. Smooth weights by distance across each joint, four per point, softened four times over the mesh.

**Posing, every frame:** two-bone inverse kinematics. The hands stay locked to the grips (±.335, .468, .13) with curled fingers and the boots stay on the deck (±.36, .08, −.34). Elbows point out and down, knees forward and out. If an arm can't reach, the hips move.

| Pose | hips (y, z) | hip pitch | lean | head |
|---|---|---|---|---|
| ride | .57, −.52 | .55 | 1.0 | .12 |
| climb | .56, −.44 | .55 | 1.12 | .05 |
| tuck (take-off) | .5, −.5 | .45 | 1.18 | .22 |
| extend (before landing) | .68, −.5 | .42 | .8 | .3 |
| land | .44, −.52 | .5 | 1.05 | .05 |

Blend at 13 per second. The body leans (±.18), turns (±.13) and looks (±.45 rad) into each turn.

**Recolouring:** in the shader, any texel whose yellow amount passes smoothstep(.1,.32) takes the crew colour, on suit and hull alike.

## 10. Spray and wake

- **Craft spray:** up to 2400 particles (900 on phones), 380 per second plus 300 more when turning hard, thrown to the outside of the turn. Three quarters are droplet clusters .28–.8 m wide, one quarter soft puffs. Gravity 15, life .4–1.15 s. Take-off adds 80, landing 190 flying up to 11 m/s.
- **Crest spray:** 1100 particles per wave (450 on phones) on the two nearest waves, computed on the GPU, blowing back off the lip and bursting from the foam ball.
- **Wake:** a 90×5 ribbon that lies on the water, widens from .45 m with the square root of its age, breaks into foam cells and fades after 4 s. It stops in the air.
- **Lens drops:** 5–7 small drops after a jump or landing plus one every couple of seconds; they refract the picture, run down slowly and never sit in front of the rider.

## 11. Interactions

- **Play** or **Ride:** the interface fades (.55 s) and moves down 14px (.7 s), Back fades in after .25 s and the hint after .4 s. The rider keeps going from exactly where they were.
- **Steering:** ←/→ or A/D turn at 2.5 rad/s; ↑ or W opens the throttle. In the air ←/→ spin the craft at up to 5.2 rad/s. Left alone, it turns back to the waves. Heading stays between .6 and 2.54. **Drag** sideways anywhere (full lock at the smaller of 110px and 22% of the width); dragging and touch give full throttle. The hint disappears on the first turn.
- **Back** or **Escape:** the automatic ride takes over, the hero returns and focus goes to Play.
- **Spots** menu: **Sand Bar** · 9 m wave, **Long Reef** · 13 m wave (chosen), **Outer Edge** · 17 m wave. The sea grows or shrinks smoothly, live (1.6 per second).
- **Crew** menu: **Ines**, **Teo**, **Mika**, each with a colour dot. Suit and jet ski change colour at once.
- Menu rows: 13px 16px padding, radius 17px, `max(16px, 20u)`, weight 600; the chosen row is sun yellow. Panels open in .3 s (opacity) and .5 s (from 10px higher at 98% size, origin 80% 0). A click on the link again, on the water, or Escape closes them. Only one is open at a time.
- **Play hover:** scale 1.035 and lighter yellow, the triangle moves .14em to the right. Press: scale .98.

## 12. Load sequence and easing

Main easing `cubic-bezier(.16, 1, .3, 1)`. When the pictures, models and first frame are ready: the canvas fades in over .7 s while the ride is already moving. Header, headline (+.12 s), Play (+.24 s) and copy (+.32 s) each rise 18px and fade in over 1 s, once.

## 13. Speed, accessibility and reduced motion

- Hidden test frames on load choose the sharpness: under 5 ms per frame 3.6 million pixels, under 9 ms 2.2 million, under 13 ms .86 million, under 20 ms .7 million, otherwise .5 million; pixel ratio at most 2. If frames stay slow, it lowers itself by a quarter.
- Draw the sky after the water, so hidden sky costs nothing. Use lighter meshes for the distant waves. Pause in a hidden tab.
- Everything works by keyboard. Closed menus and the hidden interface are `inert`; menu links carry `aria-expanded`, menu rows `aria-pressed`.
- **Reduced motion:** the hero shows one still picture of the opening moment with no entrance animation. The menus still work and repaint it. The ride only moves after the visitor presses Play, and stops again on Back.

## 14. Final check

- The rider moves left and right across the screen; no two waves in a row look the same.
- The hull never sinks into or floats above the water; hands never leave the grips.
- Headline, Play and copy stay readable and uncovered at 1440×900, 768×1024, 390×844 and 844×390.
- No extra elements: no logo mark, no counters, no scroll cue, no sound.