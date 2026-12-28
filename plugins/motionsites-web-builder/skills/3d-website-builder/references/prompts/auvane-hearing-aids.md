# Auvane: designer hearing aids told in one scroll

Build a full-screen, scroll-driven 3D product page for a fictional brand called **Auvane**. A pearl charging case rises into view and opens. As the visitor scrolls, two pearl hearing aids lift straight out of it, spin once around each other, come close to show their touch controls, and one opens to reveal a glowing core. Then it closes, the pair meets again inside a ring of light, and the page ends. Everything is live three.js on one canvas and follows one smoothed scroll value.

There are **no images, no videos and no model files**. The case, the hearing aids, the light rings, dust and lines are all built in code. The only external assets are two fonts and the three.js library.

- Library: three.js 0.170.0, https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js (plus `mergeGeometries` and `mergeVertices` from https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/utils/BufferGeometryUtils.js)
- Fonts: https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@300..500&family=Manrope:wght@400..600&display=block
- Page title: "Auvane, designer hearing aids". Meta description: "Pearl ceramic hearing aids. Scroll to take them out of their case, turn them and open them." Theme colour `#1c1413`.

## 1. Look

| Token | Value |
|---|---|
| Stage and page background | `#1c1413` |
| Text | `#f4efea` |
| Soft text | `#cdbfb5` |
| Glow (focus rings, underlines) | `#ffd9c2` |
| Menu divider | rgba(244,226,212,.42) |
| Pearl | `#d5d1cf` |
| Champagne metal | `#e3c8b4` |
| Silicone (wire, ear bud) | `#dcd4ce` |
| Settle easing | cubic-bezier(.16,.8,.2,1) |

The mood is espresso and pearl: a near-black brown room, warm light from the upper left, a copper glint from the right. Only the products are bright. No cards, no pictures, no gradients in the UI.

- **Manrope** for headlines, copy, navigation and panels: weight 500, body 16px/1.4.
- **Azeret Mono** weight 400 for product labels and everything written in square brackets.

**Size unit.** Design frame 1440 × 900. `u = min(100vw/1440, 100svh/900)`. Numbers followed by "u" are multiplied by it. Side margin `pad` = clamp(20px, 44u, 72px). Below, "a / b / c" for a font size means clamp(a, b, c).

## 2. Page structure

- The body is **500svh** tall and only there to create scroll length. All content sits in one fixed stage: inset 0, 100svh high, overflow hidden.
- The canvas fills the stage, UI above it. The browser scrollbar is hidden and replaced by a slim one (section 9).
- Scroll progress `p` runs from 0 (top) to 1 (end). It has five rest points: **0, .30, .56, .82, 1**.
- Order in depth: canvas, then leader lines, text, labels and buttons, then the menu, then panels, then the loading screen.

## 3. Text and UI, desktop

| Element | Position | Style |
|---|---|---|
| Menu pill, "MENU" and six dots | left pad, top 27u + 6px, width max(132px, 354u) | height max(44px, 47u), radius 26px, side padding max(16px, 25u), 14px / 18.5u / 26px, letter-spacing .005em, fill rgba(66,49,43,.62), 1px inner line rgba(255,226,206,.2). Dots: 3 × 2 grid of 3px dots, gaps 7px and 9px |
| "Sound" and a short line | left 50% + 200u, top 24u + 6px | 44px high, gap 11px, 14px / 17u / 25px, soft text, white on hover or when on. The line is a 32 × 16 drawing, stroke 1.2 |
| Logo: six dots and "AUVANE" | right pad, top 24u + 6px | 44px high, gap 12px, 17px / 23u / 34px, weight 500, letter-spacing .2em. The mark is 1.15em wide in a 26 × 18 box: circles of radius 1.9 at x 2.5, 13, 23.5 and y 3, 15 |
| Headline (two lines) | left pad + 16u, bottom 46u | 34px / 57.6u / 92px, weight 500, line-height 1.09, letter-spacing -.028em |
| Short copy | left 100% - pad - 178u, top 50% + 14u, width max(176px, 186u) | 15px / 19.5u / 30px, line-height 1.34, letter-spacing -.012em |
| "[ VIEW SPECS ]" | centred, bottom 40u | 180 × 44px, Azeret Mono 12px / 15u / 23px, letter-spacing .07em |
| "Ask Auvane" pill | right pad, bottom 44u | height max(46px, 51u), side padding max(24px, 35u), fully round, 15px / 19u / 28px, fill rgba(66,48,41,.5), 1px inner line rgba(255,217,194,.78), glow 0 0 22px rgba(255,190,150,.13) |
| "[ START AGAIN ]" | centred, inside the ring at the end | Azeret Mono 12px / 15u / 23px, letter-spacing .07em, padding 10px 12px |

Copy, labels and "[ VIEW SPECS ]" carry a dark text shadow: 0 0 10px rgba(28,20,19,.95) and 0 0 3px rgba(28,20,19,.8).

**Headlines and copy** (a slash marks the fixed line break), with the scroll range in which each is shown:

| Section | Headline | Range | Copy | Range |
|---|---|---|---|---|
| 1 | Hear the Room / Come Alive | start to .06 | Quiet craft for the / voices you love. | start to .05 |
| 2 | Polished to / Disappear | .22 to .40 | Auvane fits / effortlessly into / your life. | .23 to .39 |
| 3 | Adjust With / a Fingertip | .47 to .66 | Simple, intuitive / control for / every setting. | .48 to .65 |
| 4 | Clarity at / the Centre | .72 to .91 | A precision core / that keeps / every detail real. | .73 to .90 |

The last stretch, .91 to 1, has no headline: only the pair, the ring and "[ START AGAIN ]". The first headline is an h1, the others h2.

**Text reveal.** Each text has a progress `k` from 0 to 1. It enters through a soft diagonal mask: a linear gradient at 97deg, opaque up to (140k - 40)% and clear from 140k%. Entering takes 1.61 s for section 1 (rate .62 per second) and .95 s for the rest (1.05 per second), eased as 1 - (1-k)^2.2. Leaving is much faster, .38 s (2.6 per second): headlines drop the mask and simply fade, copy wipes back out.

## 4. The hearing aid, modelled in code

Units: about 3 units tall. One aid is a behind-the-ear body, a thin curved wire and an ear bud.

- **Body.** A smooth centre line through (.74,1.62), (.36,1.12), (.06,.46), (-.10,-.30), (-.09,-1.20), centripetal Catmull-Rom. Along it the half-width runs .35, .505, .60, .625, .59 and the half-depth .34, .455, .51, .53, .51, both smoothly interpolated. Round caps close both ends. The cross-section is a soft square (superellipse, exponent 2.35).
- **Seam.** The body is two pearl half-shells. A champagne metal band sits between them, from -.24 to +.24 of the depth, slightly inset (.90 to .985 of the width) with a rounded profile.
- **Collar.** A small silicone cone at the narrow top end holds the wire.
- **Wire.** A tube of radius .052, 64 segments. It has two shapes, blended by a morph: *worn* (.74,1.62), (.9,1.93), (1.08,2.1), (1.33,2.1), (1.62,1.84), (1.9,1.3), (2.02,.7), (2.04,.12), and *stored* (.74,1.62), (.87,1.88), (1,1.98), (1.13,1.91), (1.26,1.56), (1.32,1.12), (1.33,.66), (1.33,.16).
- **Ear bud.** One solid lathe-turned silicone piece that always hangs exactly on the end of the wire: a short sleeve that flows into a bud with three soft steps (radii about .39, .325 and .24) and a small sound opening. The bud lies sideways, turned by 90° less .12 rad. In the stored shape it is 96% of full size and turned 1.02 rad around the wire, mirrored between the two aids, so the pair looks symmetrical in the case.
- **Lights.** A tiny warm white status dot (radius .034) on both faces near the bottom, and three touch dots (radius .03) along the inner seam at 20%, 50% and 72% of the length.

**Materials.** Pearl: physical material, roughness .36, clearcoat .55 with roughness .22, environment 0.8. Metal: metalness 1, roughness .27, environment 1.25. Silicone: roughness .3, solid, no clearcoat, transparent only so it can fade. Join all still parts that share a material into one mesh.

**The aid that opens (aid A).** It is cut at 83% of its length. Both cut edges have a metal rim in the same soft-square outline, a dark well in the body and a grey-brown lining in the cap. Four parts lie on the line of the cut:

1. **Core:** a flat glowing lens (.40 wide, .15 high). Its surface is animated marble: warm cream (1, .955, .9) with thin copper veins (.88, .64, .49), made from noise that is warped by itself and drifts slowly. Behind it sits a soft additive halo, 3 units wide, colour `#ffc49a`, and a point light `#ffc9a0`.
2. **Disc stack:** five discs of radius .5 and .475 in brushed copper (`#a98c79`) with dark grooves (`#2f2622`), two smaller dark steps on top, seven small blocks around the rim, and six fine concentric rings on the face towards the core.
3. **Chip:** a rounded gold plate, .40 × .54 × .05, colour `#c99a4e`, with six small dark pins.
4. **Cap:** the lower end of the body.

When open amount `k` goes from 0 to 1 they slide apart along the line: core -.20 to .42, discs .16 to 1.06, chip .30 to 1.82, cap 0 to 1.86. While open they float by .025 units, sin(1.1 × time), the discs slightly out of step. Glow strength equals k.

## 5. The charging case

- Outline: superellipse, half-width 3.86, half-height 2.72, exponent 2.75.
- A deep pearl bowl (depth 2.1), a champagne rim, a glossy inner lip, and a matt tray (`#9f9691`, roughness .5) with two soft oval cradles .95 deep, centred 1.86 left and right.
- A domed lid (depth 1.25) with its own metal rim and glossy lining (`#d8d0ca`), on a three-part hinge at the top edge. Fully open is 1.52 rad (87°).
- A small warm white light on the front.
- On stage the case is scaled to .53 and tilted by -.54 rad (31° towards the viewer).
- The case material can build itself from light: first only the glowing copper edges show, then the pearl body fills in.

**In the case** the aids are smaller than anywhere else: scale .475, at x ±1.3, y -.16, z .02 (before the case scale), lying in the cradles facing the viewer. Outside the case they use the sizes in section 7. They never touch the lid, the case or each other.

## 6. Light, camera and background

- **Camera:** perspective, 26° field of view, placed so that exactly 10 world units fill the screen height. It never moves.
- **Tone:** AgX tone mapping, exposure 1.3. Antialiasing on.
- **Environment,** drawn once in code: a dark brown room (`#1d1411`) with soft boxes: large warm white above left (strength 7.5), tall one right (5), narrow one left (3.2), dim one below (1.5), strip behind above (5.5), weak brown wall in front (.9). Environment intensity .62.
- **Direct lights:** `#fff0e4` at 1.05 from (-4,6,7) and `#ffc7a4` at 1.3 from (8,2,-3).

**Behind the product**, as full-screen shaders (the rings are drawn at 55% resolution and enlarged):

- **Base:** near-black brown (.079, .056, .052), slightly darker towards the edges.
- **Sound rings:** wide, soft, blurred brown ripples centred on the case. Distance r from the centre (in screen heights) with a slow noise wobble of .035. Wave: sin(25r - .7 × time), shaped into soft ridges. They fade in between r .13 and .34 and out between .62 and 1.22, are brighter at right and left than at top and bottom, and leave a dark pool behind the case. They belong to section 1 only and fade out between p .08 and .17.
- **Dust:** 2,400 fine twinkling points gathered on the rings, mostly at left and right, additive, colour (1, .8, .68).
- **Triangle grid:** very faint copper lines in three directions, about 4.6 cells per screen height, turned slightly and in slight perspective, drifting slowly. It fades in between p .09 and .18.
- **Large soft dots:** 60 blurred points that drift upwards, shown after section 1.
- **Light lines:** four bundles of six thin copper lines that sweep across the screen on a gentle curve, each once every 9 s, at different times.

**In front of the product:**

- **Scroll arc:** a thin circle, radius .36 of the screen height, centred. It starts at twelve o'clock and grows clockwise with the scroll: length = .965 × p of a full circle. Line about 1.5 device pixels, colour (1, .86, .76), a soft tail that fades to nothing at the start, a gentle glow, and a bright dot at the tip. It appears between p .10 and .16.
- **Film grain:** very fine, about ±1.7%.

## 7. The scroll story

Every value is one smooth curve through its keys: a monotone cubic with no stop at a key and no overshoot. Between keys nothing is ever eased in two halves. Values are world units (screen height = 10) on desktop.

**Case.** It first backs away along its own opening direction, so the open lid slides past the aids, and then drops: back 0 at p 0, 2.9 at .12. Down 0 at .06, -1.6 at .12, -13 at .23. Roll 0 at .10, .35 rad at .22. It is hidden after .235.

**Leaving the case.** Each aid moves 1.9 units straight out of the case (eased over p 0 to .125, the second one .008 later). Then it blends into free flight: aid A from .085 to .235, aid B from .095 to .245. During this blend it also turns by 180° and its wire changes from stored to worn (10% to 80% of the blend).

**One single spin.** The pair turns around a common centre: 0 at p .095, a full 360° at .30, still 360° at .58, 360° + .5 rad at .82, 360° at 1. As they turn, each stays on its own side in depth, so they never pass through each other. Orbit radius: 2.1 at .08, 2.6 at .20, 2.72 at .30, 1.6 at .56, 2.2 at .82.

**Aid A (the hero):**

| Channel | Keys (p: value) |
|---|---|
| x offset | .10: 0, .30: 0, .56: .65, .82: 2 |
| y | .10: .3, .30: 0, .56: .1, .82: .15 |
| Scale | .10: .86, .30: .98, .56: 1.42, .82: 2.22, .95: .8, 1: .58 |
| Roll (rad) | .08: -.18, .19: .12, .30: 0, .56: .66, .82: 2.42, .98: 0 |
| Own turn (rad) | .58: 0, .82: π |
| Pivot moves to the cut | .58: 0, .82: 1, .96: 0 |

**Aid B (the partner):**

| Channel | Keys |
|---|---|
| x offset | .10: 0, .30: 0, .56: .75, .71: 12 (gone), .87: 12, 1: 0 |
| y | .10: -.3, .30: 0, .56: .35, .72: .7, .86: -.3 |
| z | .30: 0, .56: -3, .72: -3, .86: 0 |
| Scale | .10: .86, .30: .98, .56: .8, .86: .9, 1: .58 |
| Roll | .08: .18, .19: -.12, .30: 0, .56: -.03, .72: .3, .86: .4, .98: 0 |
| Own turn | .75: 0, .82: π |

- **Showing the faces:** both turn a further .36 rad outwards: 0 at .20, full at .30 and .56, 10% at .68.
- **Soft focus:** in section 3 aid B waits behind, blurred (about 15px at 900px height) and dimmed to 55%. Blur 0 at .44, full .53 to .60, 0 at .68.
- **Opening:** the open amount is 0 at .66, 1 from .80 to .85, 0 at .94.
- **Wire in the close-up:** aid A's wire and bud fade out between .672 and .715 and return between .875 and .92, so they never hang across the headline.
- **Floating:** between sections 1 and 5 both float by ±.05 units, at slightly different speeds.
- **End:** from .85 to 1 both settle side by side in the ring's centre, upright, wires in the stored shape, at scale .58.

What you see at the rest points: **0** open case with both aids; **.30** the two aids face to face, wires meeting in the middle; **.56** aid A large and tilted, its three touch points facing the viewer, aid B blurred behind; **.82** aid A huge and diagonal, opened, core glowing; **1** the small pair in an almost closed ring.

## 8. Labels with leader lines

Azeret Mono 11px / 15u / 23px, letter-spacing .075em, capitals. Each has a thin line (1px, text colour at 62%) that runs level from the text, bends once at 45° and ends on a small dot that stays locked to its point on the turning product.

| Label | Shown (p) | Text position from the centre, in u | Line leaves from |
|---|---|---|---|
| PEARL CERAMIC | .275 to .345 | -330, -262 | right |
| LIGHT SOUND WIRE | .282 to .345 | 118, 262 | left |
| VOLUME | .525 to .60 | -330, -198 | right |
| ROOM MODE | .532 to .60 | -292, -18 | right |
| PHONE LINK | .54 to .60 | -210, 168 | right |
| CLARITY CORE | .79 to .855 | -150, -150 | right |
| SOUND CHIP | .797 to .855 | 440, 130 | left |

In: the line draws itself in .8 s (settle easing), the text fades in over .5 s after .3 s, the dot over .4 s after .45 s. Out: line .4 s, text .35 s, dot .25 s.

**Touch controls.** VOLUME, ROOM MODE and PHONE LINK are real buttons. Each also has a round hotspot on the product: a 60u circle with a 1px light outline that grows from 40% to full size in .5 s.

- Hovering or focusing the label or the hotspot fills the circle softly, enlarges it to 116%, adds a glow, underlines the label from left to right (.45 s), and turns the aid gently so that point faces the viewer: volume (.12, -.34 rad), mode (0, -.42), link (-.12, -.34).
- Clicking sends out one ring (to 260% in .9 s) and changes the label. Volume steps "VOLUME 4/5", "VOLUME 5/5", "VOLUME 1/5" and so on (it starts at 3). Mode goes "MODE: CAFE", "MODE: MUSIC", "ROOM MODE". Link switches "PHONE LINKED" and "PHONE LINK", and the circle stays filled while linked.

## 9. Interactions

- **Scroll smoothing:** `p` follows the scroll position as a critically damped spring (strength 11.5 per second; 26 during an automatic glide). Soft start, soft stop, never past the target. Everything on the page reads this one value.
- **Rest points:** when the visitor stops scrolling for .14 s between two rest points, the page glides on to the next one in the direction of travel. It never pulls back, unless less than 4% of the way was covered. The glide takes .75 s + 5 × distance, at most 1.8 s, with a sine ease in and out. Any wheel or touch input takes over at once.
- **The page stops at both ends.** It never loops by itself.
- **Keys:** down arrow, page down and space go to the next rest point; up arrow and page up go back. **Menu links** travel to 0, .30, .56 and .82 in 1 s + 3.4 × distance, at most 3 s, with a cubic ease in and out.
- **Menu:** a click opens the pill downwards in .62 s (settle easing) and closes it in .36 s. Inside: a divider that draws from the left, then Home, Craft, Controls, Core at 23px / 34u / 54px, letter-spacing -.025em, sliding down into place one after another (.7 s each, .05 s apart), and "[ VIEW SPECS ]", which sharpens from an 8px blur. Links move 10px right and turn white on hover. The six dots twinkle on hover. The open pill is rgba(52,38,33,.72) over a 16px blur.
- **Specs panel**, bottom centre, and **Ask panel**, bottom right: width up to 400px, bottom 112u + 6px, radius 26px, padding 26px, fill rgba(52,38,33,.8) over an 18px blur, 1px inner line. They rise 22px and sharpen from an 8px blur (.5 to .7 s). Close with the cross, Escape, or a click outside. Only one is open at a time and focus returns to the button that opened it.
  - Specs rows: Shell, Pearl ceramic. Seam, Champagne steel. Weight, 2.4 g each. Battery, 26 h, 4 more in the case. Water, Rain and sweat proof. Phone, iOS and Android.
  - Ask starts with "Pick a question to begin." Clicking a question types its answer, two letters every 22 ms:
    - "Will people notice them?" → "Very little. The ceramic body sits behind the ear and the slim wire takes on the colour of your skin."
    - "How long does a charge last?" → "About 26 hours. The case holds four more full charges, so a week away needs no cable."
    - "Can I take calls with them?" → "Yes. Tap the lower touch point once and calls and music go straight to both ears."
- **Case:** hovering an aid in the open case lifts it and lets it sink back; leaving it makes the case dip slightly and sends a bright ring outwards. Clicking the case travels to section 2.
- **Core:** hovering makes it brighter; clicking makes it flare and sends out a ring.
- **Cursor lean:** the whole product group leans with the mouse by up to .05 rad sideways and .035 rad up and down, with a soft delay.
- **Sound:** off at first. The button starts a quiet chord made in the browser: five oscillators at 110, 164.81, 220.6, 277.18 and 329.63 Hz through a low-pass filter at 760 Hz (420 for cafe, 1900 for music), fading in over about a second. While it plays, the small line becomes a moving wave and the rings and dust brighten with the level. In section 1 a small "[ CLICK FOR SOUND ]" follows the mouse until sound has been used once, and a click on the empty stage starts it. Volume and mode change the real sound. It pauses when the tab is hidden.
- **Other hovers:** the logo mark turns 180° (.8 s). The brackets of "[ VIEW SPECS ]" move 6px apart. The Ask pill gets lighter and glows more.
- **Slim scrollbar:** 14px hit area at the right edge, a 3 × 64px thumb, rgba(255,226,206,.55). It can be dragged and clicked.

**Start again.** The button appears inside the ring after p .975 (fade .6 s). A click plays 3.05 s, during which scrolling is locked: the pair moves back to its place for the case; from .95 s a copper-white ring bursts from the centre and grows past the screen edges; from .25 to 1.35 s the case builds itself out of glowing edges around the aids; from 1.45 s the lid opens (1.05 s, exponential ease in and out); from 2.35 s the first headline returns. The page is then at the top.

## 10. Opening sequence

1. **Loading screen:** a solid `#1c1413` layer over everything with three thin concentric circles (radii 26, 46, 70 in a 150px box, two of them dashed, colour `#ffd9c2`) that grow in .9 s and turn once every 2.4 s. It must be solid: behind it, every pose of the story is drawn once so nothing has to be prepared while scrolling, and the visitor must never see that. The page always opens at the top, also after a reload (turn off the browser's scroll restoration).
2. At **0 s** the page is ready: the loading screen fades over .7 s after .1 s, and the scene fades up over the same time.
3. **.15 s:** the closed case rises from below and settles in 1.25 s (exponential ease out).
4. **.75 s:** the lid opens in 1.15 s (exponential ease in and out). The rings spread out from the centre, dust flying with them.
5. **1.05 s:** headline and copy of section 1 wipe in.
6. **1.15 s:** menu, sound and logo slide down from 120% of their height and fade in (1 s). **1.5 s:** "[ VIEW SPECS ]" and "Ask Auvane" rise in.

At rest the case floats by ±.035 units.

## 11. Phones and upright tablets (width less than 95% of height)

`u = min(100vw/390, 100svh/844)`, pad = 20u.

- **Top row,** 16u from the top, at least 44px high: menu 142u wide (it grows to the full width when open), sound at 178u with a 24px line, logo right with letter-spacing .14em.
- **Bottom block,** left-aligned: headline 30px / 39u / 76px at bottom 152u; copy at bottom 92u, full width, without fixed line breaks, 14px / 16u / 28px; "[ VIEW SPECS ]" left and "Ask Auvane" right, at bottom 24u.
- **Panels** span the width between the margins at bottom 84u, padding 22px. The scrollbar is 10px wide.
- **3D:** the scene centre moves up by 1.2 units and scales so the whole case fits the width. The arc radius is at most .3 of the height and 43% of the width.
- **Own choreography,** so each subject is whole and large. Orbit radius 1.1, 1.7, 1.02, .9, 1.2 at p .08, .19, .30, .56, .82.
  - Aid A: x 0, -.75, 1.25, .5 at .10, .30, .56, .82. y .55, .95, 1.2, 0, .05 at .10, .18, .30, .56, .82. Scale .74, .73, 1.14, 1.5, .75, .58 at .10, .30, .56, .82, .95, 1. Roll at .56 is .56 and at .82 is 2.02.
  - Aid B: x 0, .75, 1, 8, 8, 0 at .10, .30, .56, .71, .87, 1. y -.45, -1.1, -1.4, 1.1, 1.3, -.6 at .10, .18, .30, .56, .72, .86. Scale .74, .73, .68, .75, .58 at .10, .30, .56, .86, 1.
  - In section 2 the aids are stacked diagonally, A upper left and B lower right.
- **Labels,** 11px / 11.5u / 21px, from the scene centre in u: PEARL CERAMIC 18, -238; LIGHT SOUND WIRE -62, 176; VOLUME -140, -176; ROOM MODE -140, -44; PHONE LINK -140, 92; CLARITY CORE -74, -218; SOUND CHIP 36, 212. Never closer than 16px to an edge.
- Low, wide screens (height up to 480px): headline 29px at bottom 14px, copy 14px in a 158px column at right, smaller menu lines, panels at bottom 62px.

## 12. Accessibility and speed

- All controls are real buttons with labels and a visible focus ring (1.5px `#ffd9c2`, 4px away). The closed menu and panels cannot be reached by keyboard. The canvas is described as "Two pearl hearing aids and their charging case in 3D".
- **Reduced motion:** the case is already open, texts appear at once, rest-point gliding is off, menu links and "Start again" jump, answers are not typed, and no UI animation runs.
- Pixel ratio at most 1.5. Behind the loading screen the heaviest poses are timed and the ratio is lowered once if a frame takes longer than about 11 ms, never below .8. It may drop a little more later, but only while the page is still.
- One canvas for the whole page. Nothing is created during a scroll. Move elements only with transforms.