# Building it so it feels right

## The engine
Copy `assets/scrub.js` next to the page and use it for film. It decodes each clip once and draws it on a canvas, so scrolling is smooth in both directions. How to call it is at the top of the file. Do not scrub a `<video>` with `currentTime`: it stutters.

One loop drives the whole page:
1. `s` = scroll position in screens, eased every frame: `s += (goal - s) * (1 - Math.exp(-dt / 120))`. No easing under reduced motion.
2. `t` = film time, read from a small table of `[screens, t]` pairs. Make it **flat where people read** and steep between. Linear scroll-to-film feels cheap: the film has to slow into each line of text and speed up after it.
3. Every caption, label and button reads the same `s` and has a window: in from, in to, out from, out to. That is why scrolling back up plays everything in reverse for free.

The stage is `position: sticky; top: 0; height: 100svh` inside a tall section. About 1.2 to 1.8 screens of scroll per scene.

## Type and layout
- One idea per scene: one big line, at most one short line under it. If a scene needs a paragraph, it belongs below the film.
- Give the type a real size: the main line should be one of the largest things on the screen. Pick a display font with a character that suits this business, not the usual safe sans.
- Text and subject never share the same spot. Place each line where that scene's picture is empty, so the position changes from scene to scene.
- Check that text is readable at the middle of its window, over the actual frame behind it.
- Take the colours from the business and its materials. Two or three, plus one accent.
- No filler: no "scroll to explore" badge farms, stat rows with invented numbers, fake reviews, or "trusted by" logos.

## The end
The last scene lands on something you can act on: book, buy, call, visit. After the film, a short normal section or two with the practical things (what they do, how it works, contact). Keep them in the same world as the film: same colours, same type, one leftover object from the story.
A button that sends nothing must not pretend it did. Anything you invented about a real business (name, address, prices, hours) goes in the hand-over as a list to replace.

## Phones
- Film: keep the subject in view with `focus`, per scene. Check every scene at 390 px wide.
- Smaller type, text at the top or bottom, never over the subject. Tap targets 44 px.
- No sideways scroll.

## Before you hand over
Serve the folder over http (the film is fetched). Then take screenshots at every scene, on a 1280 px and a 390 px wide window, and **look at them**:
- Is there a blank, dark or half-loaded screen anywhere? Two scenes that look the same? Text over the subject or cut off?
- Scroll back up: does it reverse cleanly?
- Is the console free of errors?
Fix what you see and look again.
