# The Renaissance Edition: a red hero that pulls back into a one-take film

> The files named `assets/…` are not included. Their descriptions say what each one shows: make your own for your business.

Build a single-page site for a fictional art edition, **The Renaissance Edition**, "where old masters meet new machines". It opens on a pure red screen: an oil-painted scene of three Renaissance scholars crowded round a glowing laptop sits at the bottom, with a huge serif title across the foot and small white tracking boxes hopping over the painting like a vision model inspecting it. As the visitor scrolls, the painting turns out to be the first frame of a 30-second film shot in one take: the camera pulls back and back, the red becomes a backdrop cloth, then a painter's studio, a workshop, a doorway and finally a gallery where the scene hangs as a tiny picture. Five captions come and go with the picture. At the end, painted clouds roll up over the film and the page finishes on red with a short statement. One HTML file, inline CSS and JS, no framework and no libraries. Recreate it exactly as specified.

## 1. Fonts

| Role | Font | Settings |
|---|---|---|
| Display: title, captions, logo mark, statement, note headings | **Instrument Serif** (regular and italic) | weight 400 |
| Everything else | **Manrope** | weights 400 and 600; body 16px / 1.5, antialiased |

Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;600&display=swap`
Latin font files: `https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjnTLgNs.woff2` , `https://fonts.gstatic.com/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7Motmp5g.woff2` , `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2`
Fallbacks: "Times New Roman", serif and system-ui, sans-serif.

## 2. Colours

| Token | Value | Use |
|---|---|---|
| Red | `#FF0000` | hero background, the sticky screen behind the film, the closing section |
| Ink | `#0D0806` | page background behind everything, text of the hovered Contact pill |
| Bone | `#F6EFE2` | all text, borders, hairlines, focus ring |

There are no gradients, scrims or shadows behind any text. Type sits straight on the red or on the film.

## 3. Assets 

| Asset | What it is | File |
|---|---|---|
| Hero loop | 5 s, 1280 × 720, 24 fps, no sound. The oil-painted scene on flat red: three bearded scholars in dark and orange robes lean over an open laptop whose screen lights their faces; a brass armillary sphere, a quill in an inkwell and leather books on the left, a large open star atlas and scrolls on the right. They shift and breathe slightly; the clip loops. | assets/clip-1.mp4 |
| Film | 30 s, 1280 × 720, 24 fps, no sound, one continuous pull-back. Starts on exactly the hero scene. 0–8 s: the red gains edges and is a cloth hung on a wooden frame in a studio. 8–14 s: a painter at an easel is copying the scene. 14–19 s: a timber-roofed workshop full of painters at easels, all painting the same scene. 19–25 s: the camera backs out through a stone doorway. 25–30 s: a candle-lit gallery with green walls, gilt frames and a chequered floor; the workshop is now a small picture seen through an arch. | assets/clip-2.mp4 |
| Clouds | 1920 × 554 transparent WebP of cream, oil-painted cumulus clouds in one horizontal bank. Used twice. | assets/still-1.webp |

Both videos are loaded with `crossorigin="anonymous"` so their frames can be drawn to canvas. The red in the video files is slightly darker than `#FF0000`, so the film canvas gets `filter: brightness(1.154)` and the hero stage `brightness(1.123)`; with these the picture's red and the page red are indistinguishable and no edge shows.

## 4. Page structure

1. **Track**: a block 13 viewport-heights tall (`100svh × 13`).
2. Inside it, the **screen**: sticky at the top, one viewport tall, overflow hidden, red background. Everything in sections 5 to 8 lives in the screen, so the page scrolls for 12 viewports while the screen stays put.
3. **After**: a normal section on red that follows the track, z-index above it (section 9).

Side padding everywhere ("pad"): `clamp(20px, 2.4vw, 40px)`.

## 5. Header (inside the screen, always on top)

A bar across the top, padding 20px pad, items at either end, text 15px. It does not block clicks except on its two items.
- **Left**: the mark "R/E" in Instrument Serif 22px, inside a 1px bone ellipse (padding 7px 18px 9px, border-radius 50%). Links to the top.
- **Right**: a pill with a 1px bone border, two cells: "Contact" (padding 8px 18px) and, after a 1px divider, a 12px arrow icon pointing up-right (a diagonal line with an arrowhead corner, stroke 1.4). On hover the pill fills bone and its text and divider turn ink (.25s).

## 6. Hero

Fills the screen. A column layout:
- **Lede** (top left, 96px from the top, pad from the left, max 300px, line-height 1.45): "A curated edition where old masters meet new machines. Each work is painted five centuries late, and right on time."
- **Scroll cue** (right = pad, top 22vh): the word "scroll" at 14px with, 8px below, a 1px × 44px bone line that stretches from 25% to 100% of its height and back, from its top, every 2.4s.
- **Stage**: anchored to the bottom centre, width `max(100vw, 66svh × 16/9)`, aspect 16:9. It holds the hero loop (object-fit cover) and, on top, the tracking canvas. The top 30% of the video is masked from transparent to opaque so it melts into the page red with no seam.
- **Title** (pinned to the bottom, above the stage, centred, one line, clipped): "The Ren*ai*ssance Edition" in Instrument Serif, with only the letters "ai" in italic. Base size 10vw, line-height .9, letter-spacing -.02em, padding 0 (pad × .6) .04em. After fonts load, its size is adjusted so the line spans the available width exactly, capped at 19% of the window width and 34% of its height.

### Intro
The three words of the title start pushed down 105% and rise into place one after another (1.1s, `cubic-bezier(.16,.8,.2,1)`, .09s apart). The lede, scroll cue and header fade in over .9s after a .6s delay.

### Loop
Two copies of the loop clip are stacked. .75s before the playing one ends, the other starts from 0 underneath and fades in over .6s (linear); then they swap roles. The loop point never jumps.

### Tracking overlay
A canvas over the stage, redrawn every 40ms while the hero is visible:
- Nine square boxes. Each sits on one of thirteen points of interest (the three faces, the hands, the laptop, the armillary sphere, the quill, the atlas, the scrolls, the wax seal), jittered by about ±1.4% horizontally and ±2% vertically, with a side of 4–5% of the stage width × a random .8–1.25 (never under 34px). Points are weighted so faces are picked three times as often as minor objects, and two boxes avoid the same point.
- Every 350–1500ms a box hops to a new point and gets a new label.
- Inside each box, the video underneath is pixelated: that patch is sampled down to 5 × 5 pixels and drawn back up with smoothing off. Over it a 10% white wash, a 1px white outline, and a centred white number in Manrope 600 (9–13px), a random value from .3 to 2.6 shown to four decimals, for example "0.9959".
- Four thin lines (1px, white 70%) join the centres of fixed pairs of boxes: 1–4, 2–7, 3–8 and 5–9.
- With reduced motion it is drawn once and left.

## 7. The film

- A 1280 × 720 canvas, positioned exactly where the hero stage is: bottom centre, width `max(100vw, 66svh × 16/9)`, 16:9, with the same top mask.
- **Preparing frames**: the film clip plays once, hidden (a 2px, 1%-opacity element), at 3× speed. As it plays, each frame at 15 per second of film time (451 frames) is drawn to an off-screen canvas and stored as a JPEG blob at quality .84. The first one is painted to the visible canvas straight away. On phones this starts on the first touch.
- **Showing**: scrolling asks for a film time; the nearest stored frame at or before it is decoded and drawn. If frames are still arriving, it shows the closest one it has.
- **Scroll to time**: the first 12% of a viewport of scrolling hands over from the hero (below). From there to the end of the track, scroll maps linearly to 0–30 s of film. The displayed time eases toward that target by 14% per frame, so the film glides rather than snaps.
- **Hand-over**: over that first 12% of a viewport the hero stage fades out, revealing the identical first frame of the film underneath, so nothing appears to change. Over the first 55% of a viewport the title slides down out of its clipped line (by 110%) and the lede and scroll cue fade; then the hero is hidden.
- **Growing to full screen**: during the first 2.4 s of film time (smoothstep), the canvas grows from the hero width to cover the whole screen (`max(100vw, 100svh × 16/9)`), staying centred, and the top mask shrinks from 30% to 0 over the last 60% of that span. The background is still red at that point, so the growth is invisible; by the time the cloth's edges appear the film is full-bleed.

## 8. Captions

Five captions, each laid out exactly like the hero: a small paragraph top left (same position and width as the lede) and one huge line across the bottom (same style and fitting rule as the title). Each has a window of film time:

| Window (s) | Paragraph | Big line |
|---|---|---|
| 3.2 – 8.4 | Take one step back and the red has edges. Someone hung it there. | The Backdrop |
| 8.4 – 13.8 | He has been at the easel since before the screen lit up. He is not finished. | The Painter |
| 13.8 – 19.2 | Twelve easels, one subject. Every hand in the hall is copying the same astonishment. | The Workshop |
| 19.2 – 24.6 | Leave the room and it is already a picture. | The *Doorway* ("Doorway" italic) |
| 24.6 – end | Five centuries late, it hangs with the others. | The Ren*ai*ssance Edition ("ai" italic) |

Within its window a caption comes in over the stretch from 6% to 22% of the window and goes out over the stretch from 83% to 95%; the last one never goes out. Coming in, the paragraph fades up and the big line rises from 105% below inside its clipped box with a cubic ease-out; going out is the reverse. Because they follow film time, not the scrollbar, they stay in step with the picture.

## 9. After the film

A section on red, stacked above the track.
- **Clouds**: two copies of the cloud image centred on the section's top edge so they overlap the bottom of the film. Front: width `max(112vw, 1100px)`, raised by 52% of its height. Back: width `max(140vw, 1400px)`, raised by 70%, mirrored left to right, 92% opacity. As the section approaches, they drift at different speeds: the front moves by 9vh and the back by 22vh per viewport of distance.
- **Statement** (padding top `clamp(180px, 26vw, 380px)`, sides pad, bottom `clamp(48px, 6vw, 88px)`):
  - Eyebrow "THE EDITION": 13px, uppercase, letter-spacing .14em.
  - Heading, Instrument Serif, `clamp(36px, 5.6vw, 92px)`, line-height 1.02, letter-spacing -.015em, max 19 characters wide, 28px below the eyebrow: "Composed like a commission from 1526. Finished in an afternoon in *2026.*" (the year 2026 in italic).
  - Three notes in a three-column grid (gap `clamp(24px, 3vw, 56px)`), `clamp(72px, 9vw, 140px)` below the heading, under a 1px bone rule with 20px above the text. Each has an eyebrow numeral, a serif heading at `clamp(24px, 2.2vw, 34px)` and a paragraph max 34 characters wide:
    - I · "The patience is borrowed" · "Every plate starts from the rules of the workshop: one light, one subject, and nothing in the frame that has not earned its place."
    - II · "The speed is not" · "A machine lays in the picture in minutes. Then it is looked at, corrected and looked at again, until it holds as a painting."
    - III · "The hand signs it" · "Nothing joins the edition until a person has decided it is finished. That part has not changed in five hundred years."
  - Eyebrow, heading and each note fade up from 28px lower over 1s when 20% of each is on screen, once.

## 10. Phones (760px and narrower)

- Lede 15px, max 26 characters, 84px from the top. Scroll cue hidden.
- Title and caption lines wrap, left-aligned, 20vw and 19vw, line-height .84; each word of the title on its own line. No width fitting.
- Notes stack in one column.

## 11. Reduced motion and focus

- With `prefers-reduced-motion: reduce`: no intro, no loop playback, no reveal transitions, the film time follows scroll without easing, and the tracking overlay is static.
- Focus ring: 2px bone outline, 4px offset, 4px radius.

## 12. Acceptance checks

- On load the red of the video cannot be told from the red of the page; no rectangle is visible around the painting.
- White boxes hop between faces and objects, each pixelating what is under it, with changing four-decimal numbers.
- Scrolling a little changes nothing but the title sliding away; scrolling on, the camera pulls back smoothly in both directions with no stutter and no black frames.
- "The Backdrop", "The Painter", "The Workshop", "The Doorway" and "The Renaissance Edition" each rise in and out at the matching moment of the film.
- At the end, two layers of cloud slide up over the gallery at different speeds and the page lands on the red statement.
- Nothing dark is ever placed behind the type.