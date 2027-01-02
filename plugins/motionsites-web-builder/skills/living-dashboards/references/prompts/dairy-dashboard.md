# Maple & Rye Dairy: a live, interactive line monitor for a food processing floor

Build a single-page operations dashboard for an invented dairy, **Maple & Rye**. The whole screen is a warm cream page. In the middle is a photoreal isometric 3D map of the processing floor that is alive: a looping clip of the same view plays on top of the still, so bottles ride the conveyor and the filler turns. Around it sit a title, a clock, a left column of four live figures with a mini-map, a right panel with the process steps, a batch table and a temperature curve, and a row of zone tabs at the bottom. Nothing is decoration: every figure is driven by one small simulation, every machine can be opened and controlled, and the controls change the clip, the figures, the table and the chart. One HTML file, inline CSS and JS, no framework, no libraries. Recreate it exactly as specified.

## 1. Assets

| Asset | URL | Use |
|---|---|---|
| Floor map still, 3072 × 1728 WebP | https://motionsites-ai.github.io/dairy-dashboard/assets/floor-map.webp | The base picture of the map and the mini-map |
| Working-line loop, 1920 × 1080 H.264, 25 fps, 130 frames, no sound | https://motionsites-ai.github.io/dairy-dashboard/assets/floor-loop.mp4 | Plays over the still, exactly aligned with it |

The clip is loaded in a `<video muted loop playsinline preload="auto">`.

What the picture shows (16:9, camera high above at a three-quarter angle, cream floor with a faint tile grid running to every edge, no walls): back left, three tall stainless raw-milk silos on a platform with yellow rails; back centre, three stainless fermentation tanks on a platform; back right, a white cold-store room with an open door, yellow crates inside and two fans on the roof; front left, a horizontal stainless pasteuriser with a plate heat exchanger and a pump; front centre, a round filling carousel full of white bottles with conveyors of bottles entering from the left and curving away to the cold store; a small control cabinet in front. Terracotta-orange pipes carry hot product, pale blue pipes carry chilled product. In the clip only the bottles, the carousel, the roof fans and a wisp of steam move; the camera is locked.

Favicon: inline SVG data URI, a 32 × 32 terracotta `#C8562A` circle of radius 14.

## 2. Font

**Outfit** (Google Fonts), weights 400, 500, 600, 700, 800, 900: `https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap`. Stack `Outfit, system-ui, sans-serif`. Body 500, 16px/1.3, antialiased. All changing numbers use `font-variant-numeric: tabular-nums`. The standalone embeds the latin file as base64.

## 3. Colours

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FCE1C7` | page background: the average colour of the still's edges, so the map melts into the page |
| `--card` | `#FFF7EA` | cards, tags, table cells |
| `--line` | `#EBCFA6` | card borders, hairlines, slider track, off switch |
| `--ink` | `#4A2409` | all main text, toasts |
| `--soft` | `#8A6243` | secondary text, labels, axis text |
| `--terra` | `#C8562A` | accent: bars, active tabs, dots, tag headers, curve, buttons (hover `#A9431C`) |
| `--butter` | `#F4C24F` | icons, the safe band on the chart |
| `--blue` | `#7FB2D3` | cold store icon |
| `--red` | `#C5352B` | alarms |
| step colours | `#F6DDBB`, `#F3B48F`, `#BFD9EA` | process steps: neutral, hot, chilled |

There is no dark gradient, scrim or shadow behind any text. Panels are light, slightly translucent cream.

## 4. Units and layers

Every size is `calc(N * var(--u))` with `--u: min(100vw/1440, 100vh/810)`, so the design frame is 1440 × 810 and scales as a whole. Small text has pixel floors (`max(11px, …)`). Easing everywhere: `cubic-bezier(.2,.7,.2,1)`. On desktop `html, body` are `height:100%; overflow:hidden`.

Layers, back to front: the stage (fixed, full screen, `touch-action:none`, cursor grab / grabbing) holding the map, an SVG for leader lines, the machine dots (z 3) and the machine cards (z 4); then the interface pieces (fixed, z 6).

## 5. The map and its camera

- The map box is 16:9 and sized to cover the stage: width `max(W, H × 16/9)`. Inside it the still and the video are stacked, both filling it. A CSS mask fades the outer 7% on all four sides to transparent, so no picture edge is ever seen.
- The camera is three numbers: the map point (x, y as fractions of the picture) that sits on the anchor, and a zoom z from 1 to 3.2. The anchor is the middle of the free space between the left column and the right panel, at half the height. Base scale `z0 = clamp(free width / (map width × .665), .4, 1)`, so at z = 1 all the equipment fits between the panels. Transform: `translate(anchor − point × size × z0·z) scale(z0·z)`, origin top left.
- The camera eases toward its target every frame with `1 − e^(−6.5·dt)`. Limits: the point stays within about .36 of (.49, .50), tighter when zoomed out; at z ≤ 1.02 it is pulled back to the centre.
- **Drag** the floor to pan. **Wheel** zooms toward the cursor (`e^(−deltaY × .0016)`). **Pinch** zooms on touch. **Double-click** zooms in 1.8× at that point, or back out if already past 2. The **+ / −** buttons zoom by 1.5 about the anchor.
- **Zones** (point and zoom): Overview (.49, .50, 1); Intake (.27, .30, 2.1); Pasteuriser (.39, .60, 2.2); Ferment (.52, .22, 2.2); Filler (.61, .72, 2.1); Cold store (.72, .33, 2.1). Flying to a zone also opens that zone's machine card. While the visitor pans or zooms by hand, the nearest zone (when z > 1.35) becomes the active one, otherwise Overview.

## 6. Machines: dots and cards

Five machines, each with a dot on the map (position as a fraction of the picture):

| Machine | Dot x, y | Zone | Readings | Control |
|---|---|---|---|---|
| Raw milk silos | .262, .335 | Intake | Level %, Milk temp °C, Outflow L/h | switch "Intake valve" |
| Pasteuriser #1 | .385, .60 | Pasteuriser | Temperature °C, Hold time s, Flow L/h | slider "Set point" 66–80 °C, step .1 |
| Fermentation tanks | .515, .215 | Ferment | Acidity pH, Culture temp °C, Time left min | switch "Stirrers" |
| Filler #2 | .588, .745 | Filler | Speed /min, Fill level %, Rejects % | slider "Line speed" 40–140 /min |
| Cold store | .712, .30 | Cold store | Room temp °C, Crates stored, Door | switch "Door open" |

- **Dot**: a 34u hit area (at least 30px) with a cream disc ringed 3.5u in terracotta and a soft shadow; a thin ring pings outward every 2.4s (scale .6 to 2.3, fading). Hover or open: the disc fills terracotta and grows to 1.25. In alarm: red, pinging every .9s. The ping stops while the line is stopped.
- **Card**: 210u wide (at least 178px), cream, 1.5px terracotta border, 10u radius, shadow `0 10u 30u rgba(74,36,9,.18)`; pops in from scale .9 over .35s. A terracotta header with the name in white 700 uppercase and a round × button; three rows of label (soft) and value (ink 700, with a small unit); then, above a hairline, the control. In alarm the border and header turn red.
- The card sits up and to the side of its dot (46u sideways, 30u up; left of the dot for the silos and pasteuriser, right for the others), joined to it by a 1.5px terracotta leader line ending in a small dot. It stays inside the free area between the panels, and is hidden while its machine is under a panel or off screen. **Dragging a card by its header** moves it; the leader line follows.
- Pasteuriser #1 and Filler #2 are open on load. Clicking a dot toggles its card.
- **Slider**: 5px track filled terracotta up to the thumb, 18px white thumb with a 3px terracotta ring; its value is shown on the right of its label. **Switch**: 38 × 22 pill, 16px white knob sliding 16px over .3s, terracotta when on.

## 7. Interface (design pixels at 1440 × 810)

- **Title** (left 30, top 20): "MAPLE & RYE / DAIRY LINE / MONITOR" on three lines, weight 900, size 31, line-height 1.02, uppercase, followed by a 44 wheat-sprig mark drawn in SVG (five amber `#E9A23B` leaves on a stem with a terracotta tip).
- **Clock** (top 14, centred): a pill, `rgba(235,200,160,.55)`, showing today's date as YYYY/MM/DD, the time HH:MM:SS and the weekday, updated live.
- **Left column** (left 26, top 138, width 232, gap 9):
  - A terracotta bar "Line A" (800, size 19, radius 9) with a pill button on its right: a white square and "RUNNING". Clicking it stops the line: the bar turns grey-brown `#9C8876`, the square becomes a play triangle and the label reads "STOPPED" (or "CLEANING").
  - Label "DATA OVERVIEW" (800, 13.5, uppercase).
  - Four cards (cream, 1.5px `--line` border, radius 11, min height 60; hover or active: terracotta border, slide 4 to the right, soft shadow). Each is a button:
    1. A butter droplet icon, the running total of litres as a big number (800, size 24) with "L", and "Processed today". Flies to Intake.
    2. "Batch 0412", "64 % cooked" and a 46 progress ring (terracotta arc on `#F3D9B8`, percentage in the middle). Flies to Ferment.
    3. A blue snowflake, the cold store temperature with "°C", "Cold store". Flies to Cold store.
    4. A droplet with sparkles, a countdown HH:MM:SS starting at 02:15:00, "Next cleaning cycle · tap to clean now". Clicking it starts a cleaning cycle.
  - **Mini-map**: a 16:9 thumbnail of the still with a terracotta rectangle showing what the stage currently shows. Pressing or dragging on it moves the camera there (and zooms to 1.9 if zoomed out).
- **Right panel** (right 22, top 14, bottom 14, width 326): `rgba(255,247,234,.9)`, 1.5px border, radius 14, padding 12 14, a column with 8 gaps.
  - A terracotta bar "PROCESS LIST" (800, size 20).
  - "PROCESS OVERVIEW": five step buttons in a row, "Intake", "Pasteurise", "Ferment", "Fill", "Chill" (steps 2 and 3 in the hot tint, step 5 in the chilled tint), joined by short lines along which a small terracotta dot travels left to right every 1.1s (paused when the line is stopped). The step for the active zone is solid terracotta with white text. Clicking a step flies there.
  - "BATCH LIST": a table with DATE, NAME, STATE. Four rows, newest first, each a rounded cream row; the state is a small pill: COOKING (peach `#F8C9B0` / `#A23A12`), COOLING (pale blue `#CFE2EE` / `#2F6388`), PASSED (pale green `#D5E5C4` / `#44702B`), ON HOLD (butter `#F9DE9A` / `#8A5A00`), CLEANING (lilac `#E3DCF2` / `#5A4690`). It starts as Batch 0412 Cooking, 0411 Cooling, 0410 Passed, 0409 Passed. A new row slides in from 8px above. Clicking a row flies to where that batch is (cooking: pasteuriser; cooling: fermentation; passed: cold store).
  - "TEMPERATURE CURVE": the pasteuriser's temperature over the last 60 seconds, one point a second, drawn in SVG at the box's real pixel size: grid lines and labels at 60, 65, 70, 75, 80 (the scale runs 60 to 84); a butter band between 70 and 75; a dashed ink line at the set point; the curve in terracotta, 2.2px, with a soft gradient fill under it and a dot on the newest point; time labels (mm:ss) along the bottom. The curve and fill turn red while the temperature is outside the band. Hovering shows a vertical line, a ringed point and a dark tooltip such as "72.6 °C · 19:04:07". **Pressing or dragging on the chart sets the pasteuriser's set point** to that height (66 to 80), and the slider in its card follows.
  - Footer: a legend "Safe range 70 – 75 °C" with a small butter swatch, and a terracotta button "NEXT PAGE ›". It swaps the panel to an **Event log** (the bar reads "EVENT LOG"; a scrolling list of time and message, newest first, 40 at most) and the button becomes "‹ BACK".
- **Zone tabs** (bottom 18, centred): a cream pill holding ◀, "Overview", "Intake", "Pasteuriser", "Ferment", "Filler", "Cold store", ▶. Height 32, size 13.5, weight 600; the active one is terracotta with white text. The arrows step through the zones.
- **Zoom buttons** (left 274, bottom 18): a small cream stack, + over −.
- **Hint** (centred, 66 above the bottom): "Drag the floor to move · scroll to zoom · tap a dot to open a machine", fades out after the first interaction.
- **Toasts** (centred, top 52): dark ink pills (red for alarms) that drop in over .4s and fade after 3.2s. Every toast is also written to the event log.

## 8. The simulation

One state object, advanced four times a second (the temperature history once a second). Start values: set point 72.4, temperature 72.4, line speed 96 /min, flow 4,200 L/h, silo level 71 %, milk 4.1 °C, pH 4.82, culture 42.1 °C, 118 min left, cold store 3.8 °C, 1,284 crates, 18,640 L processed, batch 412 at 64 %, cleaning due in 2 h 15 min.

- **Actual speed** eases toward the chosen line speed (or 0 when stopped) at rate 2.2 per second. `k = speed / 96`.
- **Clip**: `playbackRate = clamp(speed / 96, .25, 2.2)`; paused when the line is stopped, and its saturation drops to .72.
- **Flow** = 4,200 × k with a 1.2% slow wobble, while running with the intake valve open; otherwise it decays to 0.
- **Temperature** moves toward the set point at rate .55 per second with ±.045 of noise (toward 80 during cleaning; drifting down when stopped).
- **Hold time** = 15 × 96 / speed seconds. **Fill level** = 99.2, falling .06 per unit of speed above 110. **Rejects** = .3, rising .05 per unit above 110.
- **Silos** fill at .05 %/s while the valve is open and drain at .085 × k %/s while running; empty silos stop the line with an alert.
- **Fermentation**: pH falls slowly to 4.4 (three times faster with the stirrers on); culture temperature sits at 42.1, or 43.4 with the stirrers off; time left counts down.
- **Cold store** moves toward 3.8 °C, or 9.5 °C while the door is open. Above 6 °C its dot turns red and a toast says "Cold store above 6 °C: close the door"; it clears below 5 °C.
- **Output**: every 24 bottles add a crate; litres processed rise with the flow; batch progress rises .55 × k per second. At 100 % the batch becomes Cooling, the one before it Passed, a new batch starts Cooking at the top of the table and a toast announces it.
- **Out of range**: while running, if the temperature leaves 70–75 the pasteuriser's dot and card turn red, the batch's state becomes ON HOLD, the curve turns red, its card opens if closed, and a red toast reads "Pasteuriser out of range: 75.3 °C. Batch 0412 on hold". Back in range, everything clears and a toast reads "Pasteuriser back in range. Batch 0412 released".
- **Cleaning**: stops the line for 8 seconds (state "CLEANING", a "Clean cycle" row in the table, the countdown shows the seconds left), then restarts it and resets the countdown to 4 hours.

## 9. Keyboard

1 to 5 fly to the five zones; 0 or Escape returns to Overview (Escape also closes the cards); Left and Right step through zones; Space starts or stops the line. Focus ring: 2.5px terracotta, offset 3px.

## 10. Phones (820px and narrower, or portrait)

- `--u: min(100vw/400, 1.25px)`. The page scrolls. Order: the stage (52% of the screen height, vertical swipes still scroll the page unless zoomed in), the zone tabs as a sticky strip that scrolls sideways with the active tab centred, the left column as a two-column grid of cards (the Line A bar and label span both columns, the mini-map is hidden), then the right panel at full width with a 210px chart.
- The title sits over the top left of the stage at 19px; the clock and hint are hidden; the zoom buttons sit at the top right of the stage.
- One machine card at a time, docked along the bottom of the stage at full width with its three readings side by side; no leader lines.

## 11. Fallbacks and accessibility

- With `prefers-reduced-motion: reduce` the clip is not loaded (the still stays), the camera jumps instead of gliding and animations are cut to nothing. Everything else works.
- If the clip fails to load, the still remains and every control still works.
- The stage has an `aria-label`; dots are buttons with `aria-expanded`; cards are labelled sections; switches use `role="switch"` with `aria-checked`; the run button uses `aria-pressed`; tabs and steps use `aria-current`; toasts are in a polite live region.

## 12. Acceptance checks

- Drag the Line speed slider to 134: the bottles in the clip visibly speed up, Speed climbs, Rejects rise, Hold time falls.
- Drag the Set point to 78: within a few seconds the pasteuriser card turns red, Batch 0412 reads ON HOLD, the curve turns red and a red toast appears. Drag on the chart back to about 72: it all clears.
- Open the cold store door: the room temperature climbs and alarms above 6 °C.
- Press the run button: the clip freezes, the counters stop, the travelling dots in the process overview pause.
- Click "Cold store" in the tabs: the camera glides and zooms to the cold store and its card opens; the mini-map rectangle follows.
- No picture edge is visible at any zoom, no dark shade sits behind any text, and nothing overflows sideways on a phone.
