# Stone Mill Matcha: exact recreation prompt

> The files named `assets/…` are not included. Their descriptions say what each one shows: make your own for your business.

Build one self-contained `index.html` landing page for a fictional matcha brand, **"LEAF / STILL"**. The page is a four-beat scroll story. Beats 1–3 are **one continuous film** pinned behind the page and scrubbed by scroll, with no cuts:

1. **Grind.** A stone tea mill sits on a ceramic bowl while tea leaves stream into its hopper, playing as a loop. Scrolling explodes the mill: the stones separate upward and matcha powder streams through them. The word **"Stone"** with the echo **"ground"** rises behind the mill.
2. **Pour.** The camera cranes down with the falling powder, which spirals into a speckled ceramic bowl raised on a small wooden stand, while a white kettle slides in from the right. Once the section docks, hot water pours into the bowl by itself and the powder turns into frothy matcha.
3. **Sip.** Green matcha starts to drip from the hole under that same bowl, and the camera follows the drip down into a wide plate of matcha with ripples. The last film frame is the first frame of a sip loop, which takes over. A double "SIP / SIP" headline sits on the left.
4. **Shop.** The sip scene blurs and dissolves into a shop panel with a ceramic matcha bowl. The words "FIND YOUR BOWL" blur in one after another, a swoosh line draws, stars pop, and four product cards appear around the centred bowl (an outer card higher up and an inner card lower on each side) with pager dots.

All motion inside the scene comes from video clips. Code animates only the UI: text entrances, the rising explode word, the blur-outs, the dissolve and the shop entrance.

Head:
- `<html lang="en">`, `<meta charset="utf-8">`, viewport meta `width=device-width, initial-scale=1`.
- `<title>Leaf / Still: Stone-ground matcha</title>`, `<link rel="icon" href="data:,">`.
- Two external scripts only:
  - **Lenis 1.1.13** (`https://unpkg.com/lenis@1.1.13/dist/lenis.min.js`) for smooth scrolling.
  - **mp4box 0.5.2**, loaded inside a Web Worker with `importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js')`.

---

## 1. Fonts

| Family | Use | Source | Weight |
|---|---|---|---|
| **Rammetto One** | every big headline (CALM, MILL, Stone, ground, POUR, Matcha, SIP, FIND YOUR BOWL) | Google Fonts `https://fonts.googleapis.com/css2?family=Rammetto+One&display=swap` | 400, `font-display: block` |
| **Outfit** | the logo only | Google Fonts `https://fonts.googleapis.com/css2?family=Outfit:wght@500&display=swap` | 500 |
| **DM Sans** | all UI and body text | Google Fonts `https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap` | 400, 500, 700 |

- Use the latin `.woff2` files as `@font-face` rules.
- Body: `font-family: 'DM Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased`.
- Rammetto One is always squeezed horizontally with `transform: scaleX(…)` (values per element below), `transform-origin: left top`, `line-height: .86`, `letter-spacing: -.01em`, `white-space: nowrap`.

## 2. Colours, units and reset

| Token | Value | Use |
|---|---|---|
| `--stage` | `#FAF6F3` | page background |
| `--soft` | `#EFE6D6` | reserved |
| `--subject` | `#98A648` | matcha green: CALM, the "S" of Stone |
| `--deep` | `#3C4732` | "tone" of Stone |
| `--ink` | `#1A2817` | text, pills, icons, MILL, POUR, SIP, FIND YOUR BOWL |
| `--grey` | `#5E625A` | body copy, crumb second item, card sub-lines, heart outline |
| ground | `#CCD5A3` | the word "ground" |
| Matcha word | `#B4C08A` with `mix-blend-mode: multiply` | "Matcha" in the pour beat |
| light SIP | `#F6F1E4` | the second SIP |
| pill text | `#F3F1EA` | text on dark pills and the chat icon |

Units:
- `--u: max(100vw / 1440, 100vh / 900)`: the **cover unit**. Every hero and section text piece is laid out in a 1440×900 frame (`.frame`: `width: 1440u; height: 900u`, centred with `left: 50%; top: 50%; transform: translate(-50%,-50%)`), so text scales with the video, which is also cover-fitted.
- `--n: min(100vw / 1440, 100vh / 900)`: the **contain unit**, used by the fixed nav, the chat button and the whole shop frame (`#f4 { --u: var(--n) }`), so the shop is never cropped on wide or short screens.
- On phones (see §11): `--m: min(100vw / 390, 100vh / 844)`.

Reset: `* { box-sizing: border-box; margin: 0; padding: 0 }`. Links inherit colour with no underline. Buttons have no border or background. `body { overflow-x: hidden }`. Lenis CSS: `html.lenis, html.lenis body { height: auto } .lenis.lenis-smooth { scroll-behavior: auto !important }`.

## 3. Assets

Keep every picture and film in `assets/`.

`w` is the width to save each picture at.

| Key | File | Width | What it is |
|---|---|---|---|
| heroLoop (video) | `assets/clip-1.mp4` | 1920×1080, 25 fps, 4.24 s | stone mill on its bowl, leaves stream into the hopper; seamless loop |
| film (video) | `assets/clip-2.mp4` | 1920×1080, 25 fps, 250 frames (10 s), one take | frames 0–50: the mill explodes upward, a twisting ribbon of powder streams down. 50–104: the camera cranes down, the powder lands in the speckled bowl on its wooden stand, the kettle slides in. 104–178: the kettle pours, steam, frothy matcha; a drip starts under the bowl. 178–249: the camera follows the drip down into the plate of matcha; frame 249 equals the sip still |
| sipLoop (video) | `assets/clip-3.mp4` | 1920×1080, 4.24 s | green tea streams from a speckled bowl into a plate of matcha, ripples |
| hero (image) | `assets/still-1.webp` | w=1920 | poster still of the hero loop |
| pour (image) | `assets/still-2.webp` | w=1920 | fallback still for the pour beat (reduced motion / no WebCodecs only) |
| sip (image) | `assets/still-3.webp` | w=1920 | poster still of the sip loop |
| shop (image) | `assets/still-4.webp` | w=1920 | the shop plate: speckled matcha bowl on a stone table, sprig bottom left |
| tins (image) | `assets/still-5.webp` | w=1024 | 2×2 sheet of label-free matcha tins: sage (top left), cream with sage lid (top right), pink (bottom left), forest green with brass lid (bottom right) |

- Videos: `<video muted loop playsinline preload="auto" crossorigin="anonymous">`; the hero loop also has `autoplay`. Videos are loaded at full 1080p, never re-encoded.
- The four stills sit underneath their video or canvas as posters, so the page never shows a blank area while video loads.
- The tins sheet is shown with CSS crops: `background-size: 200% 200%`, positions `0 0` (sage), `100% 0` (cream), `0 100%` (pink), `100% 100%` (forest green with brass lid).

## 4. Page structure and scroll lengths

```
header.nav (fixed)
div#film    (position: fixed; inset: 0; z-index: 0; pointer-events: none) canvas#cf + .fade#fdf: the one pinned film
section#s1  Grind   height: 100vh + 45vh   (sticky .stage inside)
section#s2  Pour    height: 100vh          (overflow hidden, scrolls normally)
section#s3  Sip→Shop height: 100vh + 55vh  (sticky .stage inside)
a.chat (fixed)
```

- CSS variables: `--E: 45vh` (explode scroll length) and `--S: 55vh` (dissolve scroll length). JS uses `E = H * .45` and `S = H * .55`.
- `.sec { position: relative; z-index: 1 }` so every section sits above the pinned film; sections have no background of their own on desktop.
- `.stage { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden }`.
- The total page height is `3H + E + S` (for 1440×900: 2700 + 405 + 495 = 3600 px).

### Video placement (`rect(key)`)
Each clip and its still is placed absolutely by JS, never with object-fit alone.

- **Desktop** (not MOB): `s = max(W/1920, H/1080)`, `w = 1920s`, `h = 1080s`, centred: `x = (W − w)/2`, `y = (H − h)/2`.
  - The shop plate (`s4`) is zoomed: `s *= 1.12`, centred at `W * .5` (clamped so it always covers). The bowl is in the centre of the plate image, so it lands in the centre of every screen.
  - The film uses the same rect as the hero (`R.f = rect('s1')`), so its first frame lines up exactly with the hero loop and still.
- **Phones** (MOB = `W <= 820 || W/H < 1`): `h = max(H * .58, W * 1.2 * 9/16)`, `w = h * 16/9`, bottom-aligned (`y = H − h`), with a horizontal focus per section: s1 `.5`, s2 `.64`, s3 `.5`, s4 `.5`. So `x = clamp(W*.5 − focus*w, W − w, 0)`.
- **Bleed**: every rect is grown by 1.4% on each side (`x −= w*.014`, `y −= h*.014`, `w *= 1.028`, `h *= 1.028`). This hides the thin darker rows the clips have at their edges.
- The film canvas `#cf` fills the screen (`inset: 0`) at `devicePixelRatio` capped at 1.5, and frames are drawn into the film rect.
- On phones the area above the clip is filled with a wall colour, and a `.fade` div at the clip's top edge (`top: rect.y − 2px`, `height: rect.h * .3`) holds `linear-gradient(wall, wall with 0 alpha)`, so the clip melts into the wall with no visible edge.
  - Hero still/loop (`#fd1`, z 3) and sip (`#fd3`, z 2) use fixed walls: s1 `#ECE1D5`, s3 `#E2D2BF`, s4 `#F1E7DD`. `#fd1` is only visible while the hero idles.
  - The film's wall changes as the camera cranes down, so it is sampled: after each film draw, read a 2-px row of the canvas at `rect.y + rect.h * .07` from the outer 10% on the left and right (the subject is in the middle), average every second pixel, and use that colour for `#film`'s background and the `#fdf` gradient.

## 5. Nav and chat button (fixed)

- `.nav`: fixed at the top, `height: 80n`, flex row, padding `0 41n 0 42n`, `z-index: 50`, `pointer-events: none` (children `auto`). No background.
- Logo, left: `LEAF / STILL`, Outfit 500, `font-size: max(15px, 23.5n)`, `letter-spacing: .075em`, ink. It links to `#s1`.
- Right group, `margin-left: auto`, gap `28n`:
  - "Log in": DM Sans 500, `max(12px, 15n)`.
  - "Sign in" pill: ink background, `#F3F1EA` text, radius 99px, `height: max(26px, 31n)`, padding `0 max(14px, 21n)`, `max(12px, 14n)` 500.
  - Three icon links, each `max(22px, 26n)` square, SVG 24×24 viewBox, stroke ink, width 1.6, no fill:
    - search: `circle(10.5, 10.5, r 6.5)` plus `M15.5 15.5l5 5`
    - bag: `M5.5 9h13l-1.2 11h-10.6z`, `M8.7 9V7.2a3.3 3.3 0 0 1 6.6 0V9`, `M6 13.2h12`
    - menu: `M3 6.5h18M3 12h18M3 17.5h18`
- `.chat`: fixed `right: max(16px, 28n)`, `bottom: max(16px, 35n)`, `max(44px, 51n)` circle, ink, `box-shadow: 0 6px 18px rgba(26,40,23,.18)`. Icon at 44%, stroke `#F3F1EA` 1.8: `M5 5.5h14v10H9.5L5 19z` and `M9 11.5c1.8 1.2 4.2 1.2 6 0`.

## 6. Shared text pieces

- `.crumb`: DM Sans 500 `15u` ink, flex, gap `13u`. It reads "Home", a chevron (`i`: `7u` square, 1.4px right and top borders, rotated 45°, opacity .8), then the page name in `--grey` 400.
- `.copy`: `15u`, `line-height: 1.6`, grey, width `240u`.
- `.cta`: flex row, gap `20u`:
  - `.pill` "Shop now": ink background, `#F3F1EA` text, `height: 50u`, padding `0 35u`, `15u` 500, radius 99px.
  - `.circ`: `49u` circle with a 1.4px ink border and an arrow icon (`M5 12h14M13 6l6 6-6 6`, stroke 1.6, round caps) at 42%.
- `.slide` (desktop only): an arrow icon `24u` (`M4 12h16M14 6l6 6-6 6`), gap `38u`, then a `92u` line. The line is 1px with `linear-gradient(90deg, ink 0 48%, rgba(26,40,23,.35) 48%)`, plus a 2px ink bar over the first 48%.
- `.big`: Rammetto One, as in §1.

## 7. Beat 1: Grind (`#s1`)

Inside the sticky `.stage`, bottom to top:
- `img#still1` (hero still)
- `video#loop1` (z 2, `transition: opacity .25s linear`), the hero loop
- `.fade#fd1` (z 3, phones only)
- `#word` (z 4), the explode word

The film canvas sits behind the whole page in `#film`. While the hero idles, the still and the loop cover it.

The hero text sits outside the stage, in `#hero-text` (absolute, top 0, `height: 100vh`, z 6, pointer-events only on links). It scrolls away normally while the stage stays pinned.

### Hero text (desktop, in 1440×900 frame units)

| Element | Text | left / top | Size / transform |
|---|---|---|---|
| crumb | Home › Mill | 93 / 296 | as §6 |
| `.calm` | CALM | 90 / 334 | `150u`, `scaleX(.86)`, colour `--subject` |
| `.mill` | MILL | 1020 / 334 | `150u`, `scaleX(.8)`, ink |
| copy | "Traditional tools. Modern rituals." / "The purest matcha, made from" / "simple ingredients and a slower" / "kind of time." (four lines, `<br>`) | 93 / 512 | as §6 |
| cta | Shop now (→ `#s3`) + circle arrow (→ `#s2`) | 93 / 640 | |
| slide | arrow + line | 1168 / 552 | |

CALM and MILL sit either side of the mill, at the height of its body.

### Load entrance
- Every hero text piece has class `.rv`: `opacity: 0; transform: translateY(26u)`.
- Two rAFs after load, each `#f1 .rv` gets `transition-delay: .15 + i*.08 s` (i = 0…5), then `html.go` is added. `.go .rv` goes to `opacity: 1; transform: none` over `.9s cubic-bezier(.22,.61,.36,1)`.
- Failsafe: add `go` after 2.5 s regardless.
- The hero loop plays from the first frame.

### The film timeline (one clip, scroll-driven)
Constants: `FA = 50` (explode done), `FB = 104` (powder landed, kettle in), `FP = 178` (pour done, drip starting), `last = nFrames − 1` (249).
- `p1 = clamp(scrollY / E)`, where E = 45% of the viewport height (the reel's 45% vh explode scroll).
- `s2Top = H + E − scrollY`, `arrive = clamp(1 − s2Top / H)` (the Pour section sliding up).
- `s3Top = 2H + E − scrollY`, `q = clamp(1 − s3Top / H)` (the Sip section sliding up), `p3 = clamp(−s3Top / S)`.
- Pour clock: `tPour` (0…1) rises by `dt / 2.4 s` while `arrive > .985`, and falls by `dt / 0.9 s` otherwise.
- `fPour = (arrive < .985 && tPour === 0) ? lerp(FA, FB, easeInOutCubic(arrive)) : FB + tPour * (FP − FB)`.
- **Film frame:** `arrive <= 0 ? p1 * FA : q > 0 ? lerp(fPour, last, easeInOutCubic(q)) : fPour`.
  - So: the explode follows the scroll; the crane down and the powder landing follow the Pour section sliding in; the pour (74 frames, 3 s at 1×) plays by itself in 2.4 s once docked and rewinds fast on scroll-back; the drip and the crane down to the plate follow the Sip section sliding in, starting from wherever the pour is.
- `idle = p1 < .004 || !live` (`live` = more than FB + 10 frames decoded). While idle the hero still, loop and `#fd1` show (opacity 1) and the loop plays; otherwise they hide (opacity 0) and the loop pauses.
- `docked3 = live && q > .995 && nFrames > 245`. The film canvas and `#fdf` show only while `!idle && !docked3`.
- Draw only when the rounded frame changes (or after resize or a new decode).

### The word "Stone / ground"
- `#word` is placed in the hero clip's own rect (same left, top, width, height as the video), so it is tied to the mill.
- Line `.w1`: "<em>S</em><span>tone</span>", centred, `font-size: rect.w * .162`, `top: rect.h * .30`, `line-height: 1`. The S is `--subject`, "tone" is `--deep`.
- Line `.w2`: "ground", `#CCD5A3`, `font-size: rect.w * .132`, `top: rect.h * .515`.
- Masks cut the letters away where the mill column stands, so the mill seems to sit in front of the word:
  - `.w1`: `mask-image: linear-gradient(90deg, #000 0 38.7%, transparent 39.9% 60.1%, #000 61.3%)`
  - `.w2`: `linear-gradient(90deg, #000 0 35.6%, transparent 36.8% 63.2%, #000 64.4%)`
- Motion: `ew = easeOutCubic(seg(p1, .30, 1))`, then `transform: translateY((1 − ew) * H * .55 px)` and `opacity = seg(p1, .30, .62)`. The word rises from below once the stones are apart, lands when the explode is complete, and then scrolls up with the Grind stage.

## 8. Beat 2: Pour (`#s2`)

- `#s2` is 100vh, transparent, and scrolls normally (no sticky). It holds only the text frame `#f2` (z 4) and `img#still2` (opacity 0; shown only when the film cannot play). The text scrolls over the pinned film.

### Pour text (desktop)

| Element | Text | left / top | Size / transform |
|---|---|---|---|
| crumb | Home › Pour | 97 / 150 | |
| `.matcha` | Matcha | 94 / 288 | `205u`, `scaleX(.82)`, `#B4C08A` multiply |
| `.pourw` | POUR | 96 / 186 | `130u`, `scaleX(.86)`, ink (drawn after Matcha so it sits on top) |
| arrow | SVG 150×40: path `M2 28 C40 25 90 22 135 18` (stroke ink 2, round) + head `M118 6 L138 18 L121 31 Z` (filled ink) | 492 / 232, `150u × 40u` | |
| copy | "Hot water. Fine powder." / "A moment of green" / "in your day." | 97 / 522, width `260u` | |
| cta | Shop now + circle arrow (both → `#s3`) | 97 / 624 | |
| slide | | 1168 / 468 | |

## 9. Beat 3: Sip (`#s3`, first half)

- Sticky stage with `#sipwrap` (z 1): `img#still3` (z 0), `video#loop3` (z 1), `.fade#fd3` (z 2, phones) and frame `#f3`:
  - crumb "Home › Sip" at 97 / 228
  - `.sip1` "SIP", ink, 98 / 262, `158u`, `scaleX(.9)`
  - `.sip2` "SIP", `#F6F1E4`, 98 / 500, `158u`, `scaleX(.9)`. It sits over the green plate.
- While the Sip section slides in, the still, the loop and `#fd3` stay hidden (opacity 0) so the film's drip shows through; the SIP text scrolls in over it.
- At `docked3` (the film is on its last frame, which matches the sip still) they show at once, and the loop starts from 0 (`currentTime = 0`, play) while the section is on screen and `p3 < .98`. Otherwise it pauses. On phones `#sipwrap` gets the `#E2D2BF` wall only while docked.
- The SIP text drifts up as the dissolve starts: `#f3 margin-top = −seg(p3, 0, .6) * H * .3 px`.

## 10. Beat 4: Shop (`#s3`, second half)

`#shop` (absolute inset 0, z 3, opacity 0, pointer-events none, plus `.live` to enable them) holds `img#shopimg` and frame `#f4`. `#f4` uses the contain unit (`--u: var(--n)`).

### Dissolve (scrubbed)
- `dz = easeInOutCubic(seg(p3, .12, .78))`.
- `#sipwrap`: `opacity = 1 − dz*.999`, `filter: blur(dz * 9 px)`.
- `#shop`: `opacity = dz`. `#shopimg`: `filter: blur((1 − dz) * 10 px)`, `transform: scale(1 + (1 − dz) * .04)`. The plate comes into focus as it settles.

### Entrance (state toggle with hysteresis)
- When `p3 > .55`, add `.in .live` to `#shop`. When `p3 < .35`, remove them.
- `.bz` elements start at `opacity: 0; filter: blur(12px); transform: translateY(10u) scale(.985)`. Going out uses `.3s ease-in` with no delay.
- In `.in`: `opacity 1, blur 0, transform none`, with opacity and filter over `.45s` and transform over `.55s`, all `cubic-bezier(.22,.61,.36,1)`, each after its own `--d` delay:
  - crumb 0
  - FIND 0, YOUR .08 s, BOWL .16 s (staggered word blur-in)
  - Shop now .12 s
  - outer cards (1 and 4) .08 s, inner cards (2 and 3) .16 s
  - dots .16 s
- Swoosh: `.ln` has `pathLength="1"`, `stroke-dasharray: 1`, `stroke-dashoffset: 1`. In `.in` it draws to 0 over `.6s cubic-bezier(.3,.6,.3,1)` after `.4s`, and undraws in `.25s ease-in`.
- Stars (`.st`): `transform-box: fill-box`, centre origin, `scale(0)` → `scale(1)` over `.45s cubic-bezier(.34,1.56,.64,1)` (overshoot pop), at delays .55 s, .75 s, .6 s, and .5 s (the dot).

### Shop layout (desktop, 1440×900 contain frame)

| Element | Content | left / top | Size |
|---|---|---|---|
| crumb | Home › Shop | 67 / 112 | |
| `.head` | "FIND" / "YOUR BOWL" (two lines, each word a `span.wd.bz`) | centred (`left: 50%`), top 78 | `80u`, `translateX(-50%) scaleX(.84)`, line-height .9, ink, centred |
| swoosh SVG | viewBox 560×230. Line: `M330 36 C400 0 470 20 440 58 C400 104 300 92 250 128 C200 164 120 170 70 192`, stroke ink 1.3. Stars (filled ink): `M378 30 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z`, `M72 182 l3 -10 l3 10 l10 3 l-10 3 l-3 10 l-3 -10 l-10 -3z`, `M532 88 l5 -22 l5 22 l20 5 l-20 5 l-5 22 l-5 -22 l-20 -5z`, and an ellipse at (372, 66) rx 4.5 ry 6 rotated 20° | 500 / 80 | `560u × 230u` |
| Shop now pill | | centred, top 282 | width `160u`, text centred |
| card 1 (outer left) | ORIGIN · sage tin · "Ceremonial Grade" · "Single Origin · Japan" | 46 / 392 | width 244 |
| card 2 (inner left) | GRADE · cream tin · "Premium Grade" · "First Harvest · Japan" | 300 / 462 | width 244 |
| card 3 (inner right) | FLAVOR · pink tin · "Vanilla Mist" · "Ceremonial Blend" | 898 / 446 | width 244 |
| card 4 (outer right) | BLEND · forest tin · "Gold Reserve" · "Stone Ground · Uji" | 1150 / 384 | width 244 |
| dots | 6 circles, first filled | centred, top 842 | `11u`, gap `19u`, 1.3px ink border |

The bowl sits in the centre between the two inner cards. The four cards are wrapped in `div.cards` (`position: absolute; inset: 0` on desktop).

Card (`article.card`):
- Background `rgba(250,246,240,.86)`, `backdrop-filter: blur(6px)`, radius `10u`, padding `22u 23u`, `box-shadow: 0 10px 30px rgba(60,71,50,.08)`.
- `h4` label: DM Sans 500 `18u`, letter-spacing .05em.
- Heart outline at top right (`21u`, stroke grey 1.5): `M12 20s-7.5-4.6-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z`.
- `.tin`: `132u` tall, radius `6u`, background `#F4EEE6`, flex centred, overflow hidden. Inside it, an `i` that is `118%` tall, square (`aspect-ratio: 1`), `margin-top: −4%`, showing the tin crop, so the whole tin is visible.
- `h5` name: 500 `17u`. `p`: `11.5u` grey, margin-top `4u`.
- Buttons, gap `10u`, margin-top `18u`: "Add to bag" (filled ink) and "Quick view" (outlined). Each is `33u` tall, padding `0 20u`, `11.5u` 500, radius 99px, 1px ink border.

## 11. Text blur-out under the nav

As in the reel, headlines dissolve when they scroll up into the nav band instead of sliding under it. After the entrance (from 2.3 s), every frame:
- Desktop: `a = H*80/900*.9 − max(70, H*.13)*.35` and `b = H*80/900*.9 + max(70, H*.13)`.
- Phones: `a = 22`, `b = 74`.
- For each direct child of `#f1`, `#f2` and `#f3`, compute `o = seg(rect.top, a, b)`, then set `opacity = o` and `filter: blur((1 − o) * 9 px)`. When `o` is 1, clear both.

## 12. Film frame cache (WebCodecs)

The clips have a single keyframe, so seeking a `<video>` backwards is far too slow. Decode the film once into a frame cache:
- A Web Worker built from a Blob:
  - fetches the film MP4 (`mode: 'cors'`) and demuxes it with mp4box (`setExtractionOptions(track.id, null, { nbSamples: 100000 })`).
  - builds the decoder description from the `avcC` box: write it into a `DataStream`, then skip the 8-byte header.
  - decodes with `VideoDecoder` (`codec`, `codedWidth`, `codedHeight` and `description` from the track).
  - draws each `VideoFrame` into a 1600×900 `OffscreenCanvas` and posts `{ i: round(timestamp/1e6 * 25), blob }` as a JPEG at quality .88, then `{ done: true }`.
- The main thread keeps `frames[i]` (Blobs) and an LRU of up to 40 `ImageBitmap`s created on demand.
  - `frame(i, dir)` returns the nearest decoded bitmap at or before `i`, looking back up to 30 frames.
  - It also pre-creates bitmaps for the next 6 frames in the scroll direction.
- Draw only when the rounded frame index changes, or after resize or a new decode.

## 13. Scrolling

- `new Lenis({ duration: 1.25, easing: t => Math.min(1, 1.001 − 2^(−10t)), smoothWheel: true, autoRaf: false })`.
- Call `lenis.raf(now)` inside your own `requestAnimationFrame` loop, which also runs every beat above. All motion reads `lenis.scroll`.
- Clicking any `a[href^="#s"]` calls `lenis.scrollTo(target, { duration: 1.6 })`.

## 14. Phones and portrait (≤ 820 px or taller than wide)

The clip sits at the bottom of each section (see §4) with the wall colour and fade above it, and the text stacks on top. The base top is `t0 = 84px`, under a 64 px nav.
- Nav: height 64px, padding `0 16px 0 18px`, logo 16px, "Log in" hidden, gap 14px.
- `.slide` is hidden. Crumb `12m` (chevron `5m`, gap `9m`). Copy `13m`, width `300m`, line-height 1.55. Pill `44m` tall, padding `0 26m`, `13.5m`. Circle `44m`. CTA gap `12m`.
- Hero:
  - crumb 20m / t0
  - CALM 18m / t0+26px at `72m`
  - MILL directly below (+`66m`)
  - copy at t0+40px+`132m`
  - cta at t0+52px+`212m`
- Pour:
  - crumb / t0
  - POUR `64m` at t0+26px
  - Matcha `94m` at +`52m`
  - arrow at 250m, +`26m`, `90m × 24m`
  - copy +`140m`, width `220m`
  - cta +`208m`
- Sip:
  - SIP 1 `96m` at t0+26px
  - SIP 2 at `100% − 150m`, over the plate
- Shop:
  - head `46m`, `scaleX(.9)`, at t0+30px
  - swoosh `300m × 124m` at `50% − 130m`
  - pill +`100m`, width `140m`
  - the bowl stays centred (plate focus .5)
  - the four cards form one row in `div.cards` at top t0+60px+`150m`: `display: flex; gap: 8px; padding: 0 20px 16px; overflow-x: auto; scroll-snap-type: x mandatory`, hidden scrollbar; each card is `position: relative`, `flex: 0 0 118k`, `scroll-snap-align: start`; the first card has `margin-left: auto` and the last `margin-right: auto`, so the row centres when it fits
  - card unit `--k` on `#f4`: tablets (601–820 px or portrait) `min((100vw − 64px) / 4, 190px) / 118`, so all four fit across; phones (≤ 600 px) `40vw / 118`, so two cards and the edge of the third show and the row swipes sideways
  - card styles in `k`: padding 10k, label 10.5k, heart 13k, tin 70k, name 10.6k (one line, `white-space: nowrap`), sub 8.6k (one line), buttons stacked 26k tall, 10k text
  - dots at `100% − 44m`
- The word "Stone / ground" keeps its clip-relative sizes, so on a phone it is cut by the screen edges like the reel.

## 15. Reduced motion

With `prefers-reduced-motion: reduce`:
- No Lenis. Both loops are hidden and never play, and the worker is never started.
- The stills show, and `.rv` and `.bz` have no transitions (the text appears at once).
- The dissolve and shop toggle still follow the native scroll.

## 16. Debug hooks (optional)

- `window.__s()` returns `{ sy, nFrames, tPour, shopIn, dF }`.
- `window.__lenis` is the Lenis instance.