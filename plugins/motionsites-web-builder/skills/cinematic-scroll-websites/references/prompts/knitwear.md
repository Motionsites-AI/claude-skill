# Ravel: knitwear scroll film (rebuild prompt)

> The files named `assets/…` are not included. Their descriptions say what each one shows: make your own for your business.

Build a one-page website for a fictional knitwear label, **Ravel**. The top of the page is a pinned full-screen film scrubbed by scrolling: a giant ball of red yarn is batted across a world knitted from wool, first cream cable-knit hills, then a cobalt wave, then butter-yellow dunes, trailing one red thread behind it. Then the camera pulls back and the whole landscape turns out to be the pattern on the front of a jumper worn by one of three laughing people. Five pieces of heavy black type slide in and out over the film, line by line. A small red ball rides a red line at the right edge as a progress marker. Below the film, a shop section shows the two jumpers, and a thick red thread draws itself down the page just ahead of the reader. One HTML file, inline CSS and JS, no libraries. Recreate it exactly as specified.

## 1. Font

**Hanken Grotesk**, weights 600 (everything) and 900 (headings, logo). Google Fonts: `https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600;900&display=swap`. Fallback `Arial, sans-serif`. `font-display: swap`.

- Body: 600, 18px/1.4, paragraphs letter-spacing -.015em, antialiased.
- h1, h2, h3: 900, letter-spacing -.055em, line-height .88, sentence case with a full stop.

## 2. Colours

| Token | Value | Use |
|---|---|---|
| `--ink` | `#100d0c` | text |
| `--paper` | `#ece0d8` | page background, nav background after the film |
| `--red` | `#c8101a` | button, thread, rail, link hover, focus ring |
| `--cobalt` | `#0a2a9c` | the word "Cobalt." |
| `--ochre` | `#7a4a00` | the word "Butter." |

Stage background behind the film: `#e0d4ce`. Button hover red: `#a90c15`. Page padding `--pad: clamp(20px, 2.8vw, 48px)`. Focus: 3px red outline, offset 4px, radius 4px. `body` has `overflow-x: clip`.

- **Button** (`.btn`): min-height 56px, padding 0 32px, radius 99px, red, white text, 20px, letter-spacing -.02em. Hover: `scale(1.04)` over .35s `cubic-bezier(.2,.8,.2,1)` and the darker red.
- **Text link** (`.more`): padding 10px 0 4px, 2px underline (border-bottom), `clamp(17px,1.5vw,22px)`; hover red.

## 3. Assets 

**Film** (1920 × 1080, 24 fps, 361 frames, 15.04 s, one continuous shot, no sound): assets/clip-1.mp4

**Five stills** (2688 × 1520 webp), shown at their film frame until the film itself has been read:

| Film frame | Still | What it shows |
|---|---|---|
| 0 | assets/still-1.webp | opening: cream cable-knit hills, the red ball of yarn in the foreground, a player in cream knitwear swinging a racket |
| 121 | assets/still-2.webp | the cobalt beat: a player in a blue jumper on a knitted blue wave, the ball in the air |
| 183 | assets/still-3.webp | the butter beat: a player in a yellow jumper diving on knitted yellow dunes |
| 264 | assets/still-4.webp | the reveal: the hills, sea and dunes are the pattern on a jumper, with the ball sitting on it as a pom-pom |
| 360 | assets/still-5.webp | the end: three people in the cobalt, the patterned and the butter jumper, laughing |

**Product photos** (1024 × 1024 png, transparent background):

| Product | File |
|---|---|
| The World | assets/still-6.webp |
| The Cobalt | assets/still-7.webp |

## 4. Navigation and rail

- **Nav** (fixed, z 10, flex space-between, padding `18px var(--pad)`): logo "Ravel" (900, 34px, letter-spacing -.06em, to `#top`); links "Knits" (`#knits`) and "Match" (`#top`), 18px, gap `clamp(18px,2.4vw,38px)`, hover red. Transparent over the film; gets the paper background (.3s) once the scroll position passes 6.5 screens.
- **Rail** (fixed, z 9, right `calc(var(--pad) - 14px)`, vertically centred, 28px wide, 34vh tall, no pointer events): a 2px red vertical line, and on it a 22px red ball of yarn drawn in SVG (a red circle with five thin dark-red `#7d070d` curved strokes). The ball moves down the line with film progress `p = clamp(s / 6)`: `translateY(p × railHeight) rotate(p × 900deg)`. The rail fades out (.4s) after 6.3 screens.

## 5. The film (`#top`, height 700svh)

`.stage`: sticky, top 0, 100svh, overflow hidden. It holds a full-size `<canvas id="film">` and five `.say` overlays (absolute, full size, hidden until their turn, no pointer events except on links).

### 5.1 Reading the film

The film has too few keyframes to be seeked smoothly, so it is played once, out of sight, and every frame is kept:
- Create a muted, inline, `crossOrigin="anonymous"` video at 2 × 2px, opacity .01, fixed at the top left, and play it at normal speed.
- In a `requestVideoFrameCallback` loop, frame index = `round(mediaTime × 24)`; draw the video into a 1600 × 900 canvas (1120 × 630 on phones), `toBlob` as JPEG at .86, and keep it as an image.
- If fewer than 93% of the frames were caught, play it a second time. Pause while the tab is hidden and resume when it is visible. Then remove the video.
- Until a frame exists, draw the nearest one that does. The five stills are loaded straight away at frames 0, 121, 183, 264 and 360, so the page works from the first moment; a film frame always replaces a still.
- With reduced motion, or without `requestVideoFrameCallback`, the film is never loaded and the five stills carry the page.

### 5.2 Scroll to film time

`s = scrollY / stageHeight`, eased each frame with `s += (goal − s) × (1 − e^(−dt/0.1))`, snapping within .0003. Film time in seconds is a smooth monotone curve (cubic Hermite with harmonic-mean tangents, so it never overshoots) through these points:

| s (screens) | 0 | .5 | 1.4 | 2.1 | 2.9 | 3.6 | 4.2 | 4.6 | 5.25 | 6 |
|---|---|---|---|---|---|---|---|---|---|---|
| film time (s) | 0 | .9 | 4.75 | 5.2 | 6.95 | 7.9 | 10.7 | 11.25 | 14.2 | 15 |

The flat stretches are where text sits: the film slows into each line of type and speeds up after it. Frame = `round(time × 24)`. On desktop the frame is drawn cover-fitted and centred; canvas resolution is CSS size × `min(devicePixelRatio, 1.5)`.

### 5.3 The type

Every line is a `.ln` (block, `overflow: hidden`, padding `.06em .08em .14em 0`, margin-bottom -.14em) holding one inner span that slides. For overlay timings `[in from, in to, out from, out to]` and line number n: `gap = (in to − in from) × .18 × n`; `a = easeOutCubic(seg(s, in from + gap, in to + gap))`; `b = seg(s, out from, out to)`; the line is at `translateY(((1 − a) − b²) × 112%)`. So lines rise from below one after another and leave upward together. The button fades (`opacity a × (1 − b)`) instead of sliding. An overlay is visible only between its first and last time.

| Overlay | Timings (screens) | Position | Content |
|---|---|---|---|
| s0 | −1, −.5, .3, .55 (already in at the top) | left `--pad`, top 14% | h1 "It starts with / one thread." at `clamp(48px,7.2vw,132px)`; below (.9em) "Knitwear for playing outside." |
| s1 | 1.4, 1.65, 2.05, 2.25 | left 45%, top 34% | h2 "Cobalt." in cobalt; "Warm when it’s wet."; link "See the Cobalt" (to `#cobalt`) |
| s2 | 2.85, 3.1, 3.55, 3.75 | left `--pad`, top 13% | h2 "Butter." in ochre; "Soft enough to fall on." |
| s3 | 4.2, 4.32, 4.55, 4.68 | left 62%, top 60% | "Wait." in white, 900, `clamp(34px,4.6vw,84px)` |
| s4 | 5.15, 5.5, 9, 10 (stays) | see below | h2 "One" and "thread."; "The whole world, in one jumper."; button "Get the jumper" (to `#world`) |

- "Cobalt." and "Butter." are `.big`: `clamp(54px,12.2vw,220px)`. Small lines are `.sub`: `clamp(18px,1.75vw,28px)`, line-height 1.25, margin `.7em 0 .5em`.
- s4: the h2 spans the top (left `--pad`, right `calc(var(--pad) + 36px)`, top 11%, `clamp(54px,11vw,200px)`) as a flex row with space-between, so "One" sits at the far left and "thread." at the far right with the people's faces between them. The sub line is bottom left (bottom 36px, max 12em); the button is bottom right (right `calc(var(--pad) + 36px)`, bottom 32px).

## 6. Shop (`section#knits`)

Padding `clamp(110px,12vw,200px) var(--pad) clamp(60px,8vw,130px)`, `overflow: clip`, position relative.

- h2 "Two jumpers. / One ball each." at `clamp(46px,8.6vw,160px)`.
- Two `article.row` (z 1): grid of two equal columns, centred vertically, gap `clamp(20px,5vw,90px)`, margin-top `clamp(60px,8vw,130px)`. Photo: full column width, max-height 88vh, `object-fit: contain`, lazy-loaded. Text: h3 at `clamp(44px,6.6vw,122px)` and a paragraph (margin-top 1.1em, max 22em, `clamp(18px,1.6vw,25px)`).
  - `#world`: photo left, text right. **The World**: "Hills, sea and dunes, with the whole match stitched across the front."
  - `#cobalt`: text left (padding-left `clamp(0px,5vw,90px)`), photo right. **The Cobalt**: "Dense rib and a high neck. Made for wind, spray and diving for low ones."
- **The thread** (`svg#yarn`, absolute over the whole section, z 0, behind the rows): one red path, round caps, stroke width `max(5px, W × .0065)`. It starts at the top of the section at `x = W − 26` (directly under the rail), and runs through the centre of each photo in turn. Each leg is a cubic curve with vertical handles 55% of the leg's height long: `C x0 (y0 + m), x (y − m), x y`. It is revealed with `stroke-dasharray = length` and `stroke-dashoffset = length × (1 − clamp((scrollY + 72% of the screen − sectionTop) / sectionHeight))`, so it draws itself just ahead of the reader. Rebuild it on resize, on load and when fonts are ready.

In-page links scroll smoothly (rows are centred in the screen, other targets go to the top); jumps longer than three screens are instant.

## 7. Phones (760px and narrower, or portrait)

- Logo 29px, nav links 16px. Rail at right 4px, 26vh tall.
- s0, s1, s2 text blocks: left 20px, right 40px, top 92px. h1 `min(14.4vw, 96px)`; `.big` `min(25vw, 150px)`. "Wait." at left 50%, top 54%, 52px.
- s4: h2 at top 92px as two stacked lines, `min(23vw, 140px)`; sub line at `top: calc(104px + min(44vw, 270px))`; button at left 20px, `top: calc(176px + min(44vw, 270px))`.
- **The film is not cropped to cover.** It sits at the bottom of the screen and its own sky colour carries on above it. For film time t: the visible share of the film's width is `zoom(t)` and the horizontal centre is `pan(t)` (same curve type as above):
  - zoom: (0, .62) (8.6, .62) (10.2, .3) (11.4, .3) (13.6, .7) (15, .7)
  - pan: (0, .6) (2, .58) (4.2, .4) (5.6, .36) (7, .66) (8.6, .68) (10.2, .56) (11.4, .56) (13.6, .5) (15, .5)
  - Drawn width `a = canvasWidth / zoom`, height in proportion, bottom-aligned; `x = clamp(canvasWidth/2 − pan × a, canvasWidth − a, 0)`.
  - Fill the canvas first with that frame's sky colour, and paint a gradient of the same colour from solid to clear over the top 13% of the picture so there is no edge.
  - The sky colour of each of the 361 frames is stored as one string of 361 six-digit hex colours, frame 0 first (it was sampled from the top edge of each frame). Use it as is:

    `e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf`
  - Canvas resolution up to 2×.
- Shop rows become one column, photo first. The thread keeps to the right edge (`x = W − 9`), swinging in to each photo's centre and back out, clear of the text.

## 8. Reduced motion

No easing of `s`; no film: the five stills are shown by scroll position (below .9, 2.5, 4, 5 screens, then the last). The thread is fully drawn. Button transition off.

## 9. Acceptance checks

- At the top the headline "It starts with one thread." is already in place over the cream hills.
- Scrolling down and back scrubs the film smoothly in both directions, pausing gently at "Cobalt.", "Butter." and "Wait.".
- At the end "One" and "thread." sit either side of the three faces, and the button goes to The World.
- The small red ball on the rail reaches the bottom of its line exactly when the film ends, then fades out as the red thread takes over in the shop.
- No horizontal scroll at any width.

## 10. Page structure

```
header.nav            logo + two links (fixed)
div.rail              red line + rolling yarn ball (fixed, aria-hidden)
main
  div#top (700svh)
    div.stage (sticky, 100svh)
      canvas#film     role="img", aria-label "A ball of red yarn crosses a world made of wool, which turns out to be the pattern on a jumper"
      div.say#s0 … #s4
  section#knits
    svg#yarn > path   the thread (aria-hidden)
    h2
    article.row#world   img + div(h3, p)
    article.row#cobalt  img + div(h3, p)   (photo second on desktop via order: 2)
```

There is no footer. Page title: "Ravel: knitwear for playing outside". Meta description: "Two jumpers, each knitted from a single thread." Photo alt texts: "Jumper with cream hills, blue waves and yellow dunes crossed by one red thread" and "Cobalt blue ribbed jumper"; both photos carry `width="1000" height="1000"`.

## 11. Storyboard (desktop)

| Scroll (screens) | Film time | On screen |
|---|---|---|
| 0 | 0 s | Cream cable-knit hills, knitted trees and clouds, the red ball of yarn large in the middle with its thread curling to a small player in cream who has just hit it. Headline "It starts with one thread." top left. |
| .3 – .55 | .5 – 1 s | The headline lines slide up and out; the ball starts to roll. |
| .5 – 1.4 | .9 – 4.75 s | The ball flies right; the hills give way to a deep cobalt sea of knitted waves. |
| 1.4 – 2.1 | 4.75 – 5.2 s | Near-still: a player in a blue jumper and bobble hat on the crest of a wave, the ball in the air. "Cobalt." rises in at 45% from the left. |
| 2.1 – 2.9 | 5.2 – 6.95 s | The sea turns into butter-yellow dunes under a warm sky. |
| 2.9 – 3.6 | 6.95 – 7.9 s | Near-still: a player in yellow diving on a dune, the ball rolling down it. "Butter." top left in ochre. |
| 3.6 – 4.2 | 7.9 – 10.7 s | The camera lifts and pulls back fast: hills, sea and dunes stack into bands with the red thread wandering across them. |
| 4.2 – 4.6 | 10.7 – 11.25 s | Near-still close-up: it is knitted fabric, and a cobalt sleeve is visible at the edge. "Wait." in white. |
| 4.6 – 5.25 | 11.25 – 14.2 s | Pull back to three people against a plain warm backdrop; the middle one wears the landscape as a jumper, the ball is its pom-pom. |
| 5.25 – 6 | 14.2 – 15 s | Hold. "One" (left) and "thread." (right) either side of the faces; sub line bottom left; red button bottom right. |
| 6 – 7 | — | The stage unpins and scrolls away with its last frame; the shop section follows. |

## 12. Implementation notes

- One `requestAnimationFrame` loop does everything: read `scrollY`, ease `s`, and only when `s` changed or a new frame arrived redraw the film, update the type, move the rail ball, toggle the nav background and set the thread's dash offset. Past 7.1 screens the film is no longer redrawn.
- `stageHeight`, canvas size, the shop section's top and height, and the thread path are measured in one `layout()` function called on resize, on window load and when fonts are ready.
- `seg(s, a, b) = clamp((s − a) / (b − a), 0, 1)`; `easeOutCubic(k) = 1 − (1 − k)³`.
- The curve helper takes points `(x, y)`; slopes between neighbours `d[i]`; tangent at an inner point is 0 if the two neighbouring slopes differ in sign, otherwise their harmonic mean `2·d[i−1]·d[i] / (d[i−1] + d[i])`; end tangents equal the end slopes; evaluate with the standard cubic Hermite basis.
- Clicking any `#` link calls `scrollIntoView` and `history.replaceState` so the address shows the target without adding a history entry.