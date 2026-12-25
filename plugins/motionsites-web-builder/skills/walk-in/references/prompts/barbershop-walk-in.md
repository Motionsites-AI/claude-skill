# Harlow & Sons — scroll walk-in barbershop landing page

Build a single-page landing site for a classic barbershop called **Harlow & Sons**. The hero is a scroll-driven walk: the visitor starts on the street facing the shop's brass-framed glass doors, and scrolling carries the camera through the doors and down the aisle to the barber's chair, where a barber gives a client a hot-towel straight-razor shave. At the chair, a looping clip takes over and an italic line, "Your chair is ready.", rises in with three buttons. A bone-coloured sheet then slides up over the pinned hero. It holds an "Our story" section, four service cards and a pinned price list where three receipts print out of three desk calculators. The mood is dark walnut, warm brass light and inky blue-black, contrasted with warm bone paper.

---

## Fonts (Google Fonts)

| Role | Font | Settings |
|---|---|---|
| Wide display (nav, buttons, headlines, card titles) | **Archivo** variable, https://fonts.google.com/specimen/Archivo | width axis at 125% (`font-stretch:125%`, `wdth 125`), uppercase. Headlines weight 900; nav, buttons and the cue weight 700; wordmark weight 800 |
| Italic serif (payoff line, "Our story" label) | **Instrument Serif** Italic, https://fonts.google.com/specimen/Instrument+Serif | 400 italic |
| Body copy | **Inter** variable, https://fonts.google.com/specimen/Inter | 400 |
| Receipts and calculator display | **DM Mono**, https://fonts.google.com/specimen/DM+Mono | 400 and 500 |

## Colours

| Token | Hex | Use |
|---|---|---|
| ink | `#141821` | headline text on the light sheet, ink button |
| dark | `#0F141E` | page background behind the hero, menu overlay |
| mid | `#433A2D` | ink button hover |
| brass | `#B8893A` | primary "Book now" button |
| brass-hi | `#D2A65A` | brass hover, wordmark over the hero |
| bone / cream | `#F1EEE8` | light sheet, light text over the hero |
| paper | `#F7F4ED` | receipts |
| body text | `#2B2F38` | story paragraph |
| card caption | `#30343d` | service card text |

## Units and breakpoints

All sizes use a fluid unit **u**:
- **Desktop:** 1u = 100vw / 1440.
- **Tablet (≤1023px):** 1u = 100vw / 1000.
- **Mobile (≤767px):** 1u = 100vw / 420.

Sizes below are given in u.

---

## Assets (all direct links)

- **Street plate (first frame and poster)**, 1344 px WebP: https://motionsites-ai.github.io/barbershop-walk-in/assets/street.webp
  - Night street facade of a dark stone barbershop. "HARLOW & SONS" is in brass letters over two open brass-and-glass doors, with a barber's pole on the right, a potted olive tree on the left and a brass bench. Through the doors you see a long walnut room with a glowing grid ceiling, a row of black leather chairs, and the barber and client at the far end.
- **Walk-in film (scrubbed by scroll)**, 1920×1080, 25 fps, 106 frames, 4.24 s, one keyframe: https://motionsites-ai.github.io/barbershop-walk-in/assets/walk.mp4
  - A single forward dolly from the street through the doors and down the aisle. It ends on a medium-wide shot of the chair: the barber stands on the left holding a straight razor, and the client reclines in a white cape with a towel draped over the chair arm. Steam rises.
- **Chair idle loop**, same last frame as the film, 4.24 s; loop at 4.0 s: https://motionsites-ai.github.io/barbershop-walk-in/assets/idle.mp4
  - The barber shaves slowly while steam drifts. Its first and last frames match the end of the walk film.
- **Story razor loop**, 1664×1248 with thin black bars on the left and right; loop at 4.0 s: https://motionsites-ai.github.io/barbershop-walk-in/assets/razor.mp4
- **Story still (poster under the loop)**, 1120 px WebP: https://motionsites-ai.github.io/barbershop-walk-in/assets/shave.webp
- **Service portraits sheet**, a 2×2 grid of 4 studio portraits on warm grey, 896 px WebP: https://motionsites-ai.github.io/barbershop-walk-in/assets/portraits.webp
  - Top left: slick back, side profile. Top right: buzz cut, from behind. Bottom left: modern mullet, three-quarter view. Bottom right: curly top, facing forward.

---

## 1. Navigation (fixed, on top of everything)

- **Layout:** a full-width row, padding 26u top and bottom and 46u left and right, gap 40u, Archivo wide uppercase, colour cream.
  - **Left:** a burger, 32×22u, made of three 2 px bars. Opening the menu turns it into an X: the top bar moves down 10u and rotates 45°, the middle bar fades out, the bottom bar moves up 10u and rotates −45°, over 0.45 s.
  - **Next to it:** "BOOK NOW", 16u, weight 700, letter-spacing .05em.
  - **Right (margin-left auto):** the wordmark "HARLOW & SONS", 19u, weight 800, letter-spacing .14em, colour brass-hi.
- **Wordmark visibility:** it starts invisible so it never doubles up with the brass letters on the facade. Its opacity = clamp((walk progress − 0.14) / 0.10), so it fades in during the first quarter of the walk.
- **Light state:** when the light sheet's top edge is within 40 px of the top of the screen, the nav gets its light state:
  - text turns ink and the wordmark turns ink;
  - a backdrop fades in behind it (bone at 90% with a 10 px blur and a 1 px hairline shadow `rgba(20,24,33,.08)`), over 0.4 s.
- **Burger menu:**
  - It opens a full-screen dark overlay that wipes down (`clip-path: inset(0 0 100% 0)` → `inset(0)`, 0.7 s, ease `cubic-bezier(.22,1,.36,1)`).
  - It holds three huge links, "Story", "Services" and "Prices", in Archivo wide 900 at 96u with line-height .95. Each slides up from 40% below and fades in, staggered 0.06 s.
  - Link hover colour is brass-hi.
  - Smooth scrolling pauses while the menu is open.
- **On-load reveal:** the burger, "BOOK NOW", the cue text and the cue arrow rise 16u and fade in over 1–1.1 s, with delays 0, .12, .24 and .45 s.

## 2. Hero: the walk-in (pinned)

- **Track:** the hero track is `WALK + HOLD + 2 × viewport height` tall. WALK = 1.2 × viewport height, HOLD = 0.35 × viewport height.
- **Stage:** sticky at top 0, full viewport, background dark.
- **Canvas:** a full-screen canvas draws the walk film cover-fit (centred; on mobile the horizontal anchor moves from 50% to 38% across the walk so the barber stays in frame). Until the film is ready it shows the street plate.
- **Scrub:**
  - Walk progress p = clamp(scrollY / WALK). Frame index = p × (frameCount − 1).
  - Draw frame floor(f), then cross-fade the next frame on top with alpha = the fraction, so slow scrolling stays smooth.
  - Decode every frame up front with WebCodecs, because seeking a one-keyframe MP4 in a `<video>` element is too slow:
    1. fetch the MP4 and demux it with mp4box.js;
    2. decode with VideoDecoder;
    3. draw each frame to an OffscreenCanvas (1920×1080 on wide screens, 1280×720 otherwise) and store it as a JPEG blob, quality .9.
  - Keep about 36 decoded ImageBitmaps in a small LRU around the current frame (3 behind, 8 ahead).
  - Skip repeated frames: the film has a few frames that barely differ from their neighbour, which would show as hitches. For each frame, measure the mean absolute difference from the previous frame on a 32×18 thumbnail. Leave a frame out of the scrub sequence when its difference is below 25% of the smaller of its neighbours' differences.
- **Smooth scrolling:** Lenis, lerp .1, wheelMultiplier 1. Drive it from your own requestAnimationFrame loop.
- **Scroll cue:** bottom centre at 34u, "SCROLL TO STEP INSIDE", Archivo wide 700 16u, letter-spacing .06em, cream.
  - Below it, a 28×14u chevron that nudges down 5 px and back every 2.2 s.
  - The cue fades out over the first 6% of the walk and is hidden after that.
- **At the chair** (p ≥ 0.995 and scrollY < WALK + HOLD + viewport height):
  - **Idle loop:** the idle loop fades in over 0.35 s on top of the canvas. Use two `<video>` players on the same clip; at 4.0 s start the second from 0 and cross-fade it in over 0.2 s, then swap the players. The loop is seamless, so it never jumps.
  - **Bottom gradient:** it covers the lower 46%, from `rgba(10,12,18,.78)` to transparent, and fades in over 0.6 s.
  - **Payoff:** centred, bottom 64u, gap 26u.
    - "Your chair is ready." in Instrument Serif italic, 52u, line-height 1, cream, letter-spacing −.005em.
    - A button row, gap 12u:
      - **BOOK NOW:** brass fill, ink text; hover brass-hi.
      - **SEE PRICES:** ghost.
      - **OUR STORY:** ghost.
    - Each payoff element rises 18u and fades in (opacity 0.45 s, transform 0.7 s); the buttons are delayed 0.08 s.
  - **Scrolling back up:** leaving the chair hides the payoff and the idle loop again. Scrolling back into the walk resets the idle loop to its first frame, so the walk always ends seamlessly on it.
- **Buttons, shared style:** Archivo wide 700, 13u, uppercase, letter-spacing .06em, padding 16u × 26u, line-height 1.
  - Hover lifts the button 2 px; transitions take 0.35 s.
  - The ghost style has a 1 px border `rgba(241,238,232,.55)`, a `rgba(15,20,30,.18)` fill and a 6 px backdrop blur; on hover the border turns cream and the fill `rgba(241,238,232,.1)`.
  - The ink style is an ink fill with bone text; hover is mid.
- **Links:** every link scrolls smoothly with Lenis over 2.2 s with easing 1 − (1 − t)^4.
  - "Book now" and "See prices" go to the price list, already fully printed (prices top + PRINT).
  - "Our story" goes to the sheet top.

## 3. The sheet (slides over the pinned hero)

- **Sheet:** a bone background with a negative top margin of one viewport height, so it slides up over the still-pinned chair shot.
- **Text reveals:** text blocks fade up 28u over 1–1.1 s once 20% visible, staggered with small per-element delays.

### Our story
- **Grid:** two columns, 560u and 1fr, gap 96u, padding 150u top, 66u left, 34u right.
- **Left column:**
  - "Our story", Instrument Serif italic 32u, ink.
  - The headline "20 years, / set in / brass." on three lines: Archivo wide 900, 86u, uppercase, line-height .9, letter-spacing −.01em, margin 40u above and 36u below.
  - Body, Inter 19u, line-height 1.5, max-width 500u: "Since 2004, Harlow & Sons has been a home for classic barbering — sharp cuts, closer shaves and unwavering attention to detail. Built on craft, community and modern tradition, we keep things simple: great service, properly done."
  - An ink "BOOK NOW" button, 40u below the body.
- **Right column:** a card with aspect ratio 1532/1248.
  - It shows the story still, with the razor loop on top. Crop the loop's black side bars by making the video 108.616% wide with left −4.308%.
  - The loop plays only while the card is on screen, with the same two-player seamless loop at 4.0 s.

### Services
- **Grid:** four columns, gap 10u, padding 72u top and 29u left and right.
- **Each card:**
  - A photo frame, aspect 268/318, with overflow hidden.
  - The photo is the matching cell of the 2×2 portrait sheet: `background-size: 200% 200%`, position (x·100%, y·100%), aspect 4/5, scaled 1.08.
  - The title is Archivo wide 900, 22u, uppercase, 24u above; the caption is Inter 15u, `#30343d`.
  - **Slick back:** "A clean, timeless finish."
  - **Buzz cut:** "A low-maintenance classic."
  - **Modern mullet:** "Texture and shape, with attitude."
  - **Curly top:** "Natural volume, defined and controlled."
- **Rise on scroll:** each card rises from 160u below.
  - progress q = easeOutCubic(clamp((viewport height − cardTop) / (0.6 × viewport height) − stagger)), where stagger = index × 0.07 on desktop and (index mod 2) × 0.08 on mobile.
  - translateY = (1 − q) × 160u.
- **Parallax:** inside the frame the portrait drifts. k = clamp((viewport height − cardTop) / (viewport height + cardHeight)); the image is offset by (0.5 − k) × 0.1 × cardHeight.

### Price list (pinned while receipts print)
- **Track:** the track is viewport height + PRINT tall (PRINT = 0.75 × viewport height). The section inside is sticky, padding 118u top and 44u left and right.
- **Header row:** "SEE OUR PRICE LIST." (Archivo wide 900, 66u, no wrap) on the left and an ink "BOOK NOW" on the right.
- **Calculators:** three columns, 44u below the header, each centred and 326u wide.
  - **Calculator body:** a dark gradient `#22252c` → `#121419`, radius 12u at the top and 7u at the bottom, padding 12u, a soft drop shadow, and a 5u dark paper slot along the bottom edge.
  - **Display:** a green-grey LCD (gradient `#C3C8B6` → `#AEB4A0`), 40u tall, inset shadow, DM Mono 21u, right aligned, starting at "$0.00".
  - **Keys:** a 4×3 grid (7 8 9 C / 4 5 6 + / 1 2 3 =) plus a tall "TOTAL" key in a fifth column 1.45× wide, rows 22u, gap 5u.
    - Number keys are cream gradient keys `#F4F0E7` → `#DDD7CA` with a 2 px `#8d8778` bottom shadow, DM Mono 500 13u.
    - TOTAL is Archivo 600 11u.
- **Receipt:** it hangs from the slot, tucked 14u up under the calculator and inset 14u on each side.
  - Paper `#F7F4ED`, DM Mono 13.5u, padding 30u × 16u, with a zig-zag torn bottom edge: a conic-gradient mask with 12u teeth.
  - Content:
    - "HARLOW & SONS" (500, 15u, letter-spacing .12em) and "BARBERSHOP" (11.5u, .14em), centred;
    - a dashed rule;
    - five lines with the name on the left and the price on the right;
    - a dashed rule;
    - TOTAL.
  - **Left receipt:** Haircut $45, Skin Fade $30, Beard Trim $20, Hot Towel Shave $25, Haircut + Beard $15, total $135.
  - **Middle receipt:** $50 / $35 / $20 / $25 / $15, total $145.
  - **Right receipt:** $55 / $40 / $25 / $30 / $15, total $165.
- **Printing:** as you scroll through the pinned section, the receipts print downwards.
  - Per receipt, print = clamp(((scrollY − pricesTop) / PRINT − offset) / 0.88), with offsets 0, 0.04 and 0.12.
  - Reveal with `clip-path: inset(0 0 (1 − print)·100% 0)` while the paper slides from −8 px to 0.
  - Each LCD counts up: once a line has printed past, its price is added to the display. When TOTAL prints, the display shows the full total.
- **End:** 120u of empty bone below.

---

## Tablet (768–1023px, 1u = vw/1000)
- **Story:** two equal columns, gap 56u, top padding 170u; headline 74u.
- **Services:** a 2×2 grid, gap 16u, top padding 90u; titles 28u, captions 18u, 30u between rows.
- **Prices:** top padding 150u, headline 54u, calculators 278u wide, 24u gap in the header.

## Mobile (≤767px, 1u = vw/420)
- **Nav:** padding 22u × 20u, burger 28×19u, "BOOK NOW" 13u, wordmark 13u with .1em tracking. Menu links 52u.
- **Hero:**
  - The canvas anchor moves from 50% to 38% during the walk, so the chair scene stays framed in portrait.
  - Cue 14u at bottom 30u.
  - Payoff at bottom 40u, "Your chair is ready." 40u.
  - Buttons wrap: BOOK NOW takes a full row on top, with SEE PRICES and OUR STORY side by side below; gap 8u, padding 16u × 20u.
- **Story:** one column, padding 110u top and 20u at the sides, label 28u, headline 52u, body 17u.
- **Services:** a 2×2 grid, gap 10u, titles 15u, captions 13.5u. Cards rise with a stagger by column only.
- **Prices:** not pinned. The header stacks (headline 40u, wraps), and the calculators stack in one column (320u wide, gap 40u). Each receipt prints from its own position on screen: print = clamp((0.92 × viewport height − columnTop) / (0.55 × viewport height)).

## Reduced motion
- With `prefers-reduced-motion: reduce`, stop the chevron nudge. Everything else is driven directly by the scroll position, so it follows the user's own scrolling.

## Details
- Set `history.scrollRestoration = 'manual'` and start at the top, so the walk always begins on the street.
- Recompute layout on resize (width changes, or height changes over 120 px) and after the fonts load.
- The film's last frame and the idle loop's first frame are the same image, so the hand-off at the chair is invisible.