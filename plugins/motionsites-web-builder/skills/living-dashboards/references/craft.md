# Craft: layout, colour, charts, motion

Contents: 1 One unit for everything · 2 Panels and type · 3 Colour · 4 Charts that say something · 5 Running numbers · 6 Chain reaction · 7 Opening · 8 Phones · 9 Common mistakes

## 1. One unit for everything
A dashboard is one composition, like a poster. Draw it on a 1440×900 canvas (or the reference's own size, if it has another) and scale it as a whole:

```css
:root{ --u: min(100vw / 1440, 100vh / 900) }
.card{ left: calc(27 * var(--u)); width: calc(470 * var(--u)) }
.small{ font-size: max(11px, calc(12.5 * var(--u))) }
```

Use `min` for the interface, so nothing is ever cut off. Only the picture may use `max`, to cover the screen. Anchor left cards to the left edge and right cards to the right edge, so wide screens open up the world instead of leaving gaps.

## 2. Panels and type
- Panels of different sizes: one tall, one wide, a few small. A grid of equal boxes is the look to avoid.
- Radius 14 to 20 on panels, smaller inside them. One thin border of the text colour at 10%. One soft shadow or none.
- One typeface, two at most: a characterful one for the title, a plain one for the rest. Three sizes carry the page: title or lead number (60 to 96), figures (22 to 30), labels (12 to 14).
- `font-variant-numeric: tabular-nums` on every figure that changes, or the layout trembles.
- Units are smaller and lighter than their number: **48.6** t.

## 3. Colour
Pick four from the picture: panel, text, muted text, accent. The accent marks what is active and the newest data, nothing else. Keep red for alarms. A status is never colour alone: add a word.

## 4. Charts that say something
- Label the scale, the unit and the period. Highlight one point and write it out: "Oct · 3.1k cases".
- Show the limit next to the value: a safe band, a target line, "max 20".
- Draw SVG charts at their real pixel size and redraw on resize, so lines and text are not stretched.
- Hover shows the exact value. Better, let the chart be a control: in Dairy you drag on the temperature chart to set the temperature.
- Shares add up to 100. Bars start at zero.

## 5. Running numbers
- One `state` object, one clock. Advance it four times a second, draw every frame, add a history point once a second.
- Values glide to a target and wobble a little: `v += (target - v) * (1 - Math.exp(-dt * rate)) + noise`. Totals only go up.
- Give it limits and consequences. If the temperature leaves its range, something happens, and it clears when it is back.
- Something that takes 11 minutes in real life runs faster in a demo, and starts just before its interesting moment, so the main button works as soon as the page opens.
- Keep the simulation apart from the drawing, so real data can replace it: `tick()` today, `fetch()` or a socket tomorrow.
- Real date, from the user's clock. The time too, unless the scene has a time of day: a city at dusk shows an evening hour, and the day runs from there.
- Stop the clock when the tab is hidden, and carry on from there.

## 6. Chain reaction
The best moment of the page. One action, then its effects in the order they would really happen:

| After the click | Example from Vineyard |
|---|---|
| 0 ms | The button presses in and changes its words: "Crew 3 picking now" |
| 300 | The main figure counts up, its chart line extends |
| 420, 540 | The next two figures follow |
| 1250 | A whole number flips: 14 → 15 pickers |
| 1700 | The work order's steps fill up |
| 2300 | A new message slides into the list |

Ease out (`cubic-bezier(.22,1,.36,1)`), 400 to 800 ms each. The world answers too: the field lights up, the film speeds up, the room gets brighter.

Give the action a way back or a next step: undo, the next field, the next batch. A button that is dead after one click ends the page.

## 7. Opening
Under 2 seconds: the world first, then panels from the nearest edge, 40 to 80 ms apart, then the charts draw and the numbers count. Use `fill: backwards` and a timer that shows everything after 3 seconds whatever happens, so a slow font never leaves an empty screen.

## 8. Phones
Not a smaller desktop. The world takes the top 50 to 60% of the screen with its markers; the title sits on it; the cards follow in one column in order of importance. Side menus become a bar. Search goes under the map, not over it. A card about something on the map opens below the map or slides up from the bottom, so you still see what you tapped. Targets are 44 px. Dragging the map must not stop the page from scrolling: take horizontal and two-finger moves, leave vertical ones to the page.

## 9. Common mistakes
- Two open cards on top of each other, so a click lands on the wrong one. Opening one closes or moves the other.
- A title straight on a map that zooms: sooner or later something slides under it. Give it a panel.
- Second film player gets a higher `z-index` than the markers: everything on the map disappears after the first loop. Give markers and overlays a higher layer than both players.
- `<br>` hidden on phones glues two words together. Keep a space before it.
- A bottom menu hidden behind a card, because both have the same `z-index`.
- Buttons that do nothing, search boxes that don't search, tabs with one working tab. Make it work or leave it out.
- Percent badges ("+12.5%") with no "compared to what".
- Emoji as icons. Draw simple line icons, all with the same stroke.
- Purple-blue gradients, glowing borders, a robot assistant in the corner that nobody asked for.
