---
name: 3d-website-builder
description: Build a 3D website, a real page with a live, interactive 3D scene (three.js / WebGL) that visitors can turn, scroll through or play with, for a product, brand, shop, clinic, portfolio or event. Starts from eight finished open-source 3D sites and their full build prompts. Use this whenever the user wants a 3D website, 3D landing page, 3D product page or 3D hero, asks for three.js, WebGL, Spline-style or "Awwwards-style" 3D, wants a product that spins or comes apart on scroll, glass, liquid or particle effects, a 3D carousel, or a playable scene on a page, even if they only say "make it 3D" or "make it interactive like those award sites".
---

# 3D Website Builder

A good 3D website has one object or one place that matters, lit well, that answers to the visitor, with a normal readable page around it. A bad one has a spinning shape behind text that has nothing to do with the business. This skill gives you eight finished examples of the first kind, with the prompt that builds each one. Your job is to pick the closest and make it the user's.

## Workflow

### 1. Read the brief
Settle three things:
- **The hero object:** the one thing worth seeing in 3D. For a product it is the product. For a service it is the thing the service is about (blood cells for a lab, a jet ski for a riding school).
- **What the visitor does with it:** turns it, scrolls through it, browses it, or plays with it. Pick one as the main thing.
- **What it must lead to:** buy, book, sign up, contact.

Ask only for what you cannot invent: the real name, and whether they have a 3D model (.glb) or product photos. Never invent facts about a real business (prices, reviews, medical claims). Use marked placeholders and list them at the end.

### 2. Pick ONE reference
Pick by what the 3D *does*, not by industry.

| Reference | What the 3D does | Pick it for | How the 3D is made | Prompt |
|---|---|---|---|---|
| **Auvane** | A product rises out of its case, turns, opens to show its core, and goes back, all on scroll | A device or product with a story to tell: audio, wearables, tools, cosmetics | Modelled in code, no files | `references/prompts/auvane-hearing-aids.md` |
| **Hot Sauce** | One glass bottle stays pinned while four sections scroll behind it, bending the text through the liquid; flavours switch | Bottles, drinks, sauces, perfume, skincare: one pack, a few variants | Modelled in code + 3 pictures | `references/prompts/hot-sauce.md` |
| **Feather Atlas** | Turn, zoom and switch between detailed models, with facts beside them | Catalogues, museums, shops, configurators: anything to inspect closely | 2 model files | `references/prompts/feather-atlas.md` |
| **Blood Lab** | Hundreds of cells stream past the camera with real collisions, then the scene shrinks into a full landing page | Health, science, food, tech: an invisible or abstract subject. The best start for a complete business page | Built in code | `references/prompts/blood-lab.md` |
| **Glass Ornaments** | Products tumble in one by one on scroll, then a catalogue, a basket and an order form | A small shop with 2 to 6 products, seasonal drops | Custom glass rendering. The hardest to change | `references/prompts/glass-ornaments.md` |
| **VHS Archive** | A curved shelf of items you drag through; one opens into a detail page | Portfolios, films, books, records, any collection of covers | CSS 3D only, no library. The lightest | `references/prompts/vhs-archive.md` |
| **Future Fashion** | A glass figure looks at the cursor in front of a moving sky | One-screen launches, fashion, music, events | 1 model file + a sky loop | `references/prompts/future-fashion.md` |
| **Big Wave Rider** | A live ocean with a rider; press Play and steer | Sport, games, travel, campaigns: when playing is the point | Water in code + 2 model files. The most work | `references/prompts/big-wave-rider.md` |

Tie-breaks: one physical product goes to Auvane; one see-through product goes to Hot Sauce; a service business that needs a whole page goes to Blood Lab; many flat items go to VHS Archive. Say which one you picked and why in one line.

### 3. Read the reference prompt in full
It is the spec: sizes, colours, lights, materials, camera, timings. Read all of it before writing code. The finished site is public, so when the prompt leaves a doubt, read the working code:

`curl -s https://raw.githubusercontent.com/Motionsites-AI/<reference>/main/index.html | sed -E 's/base64,[A-Za-z0-9+\/=]{200,}/base64,CUT/g'`

`<reference>` is the prompt's file name without `.md`. For **Auvane** and **Big Wave Rider** read the `source/` folder in their repository instead: the same scene in small, readable files (Auvane: `models.js`, `stage.js`, `story.js`; Big Wave Rider: `wave.js`, `ride.js`, `scene.js`).

### 4. Decide where the 3D comes from
Read `references/models.md`. In short: use the user's model if they have one; build it in code if it is made of simple shapes (bottles, cans, boxes, cards, cases, cells, rings); otherwise generate a model from a picture; if none of that is possible, use a flat item in CSS 3D. A plain shape with great light beats a detailed model with bad light. Never ship a rough lump and call it the product.

### 5. Plan it in a few lines
Write the 3 to 6 moments of the page: what the object does, and what the page says there. Show it to the user if you can ask; it is the cheapest moment to change direction.

### 6. Build
Read `references/craft.md` first.
- In an existing project, build in its stack. Otherwise one `index.html` with inline CSS and the media in `assets/`; scripts may be inline or small modules in `assets/`.
- Start from `assets/stage.js`. It handles what usually goes wrong: sharpness that adapts to the device, resizing, hidden tabs, reduced motion, no WebGL and a lost graphics context.
- Keep the reference's structure, camera and timing. Change the object, brand, copy, colours and type.
- Headlines, prices and buttons are real HTML over the canvas, not drawn in 3D. Search engines, screen readers and phones need them. The exception is text that glass must bend: draw it in the scene and keep the same text in the HTML, shown when 3D is off and always there for screen readers.
- Pin the three.js version the reference uses. Its addons must come from the same version.

### 7. Check it like a visitor
Serve the folder (`python3 -m http.server 8000`); models and modules do not load from a double-clicked file. Take screenshots and look at them:
- **First second:** a poster or the page's own colour and headline are there before the 3D is. Never a black or empty screen.
- **Every moment** from the plan, at 1440×900 and 390×844. The object is whole, well lit, and not behind the text, and no long word runs off the phone screen.
- **The object from its worst angle:** no holes, no black faces, no blown-out white.
- **Touch:** on a phone the page still scrolls when the finger starts on the 3D.
- **Reduced motion**, and WebGL switched off: the page still reads and the button still works.
- **The console** is clean and nothing returned 404.

Then ask of the first screenshot: would someone stop here? If it looks like a demo, fix light, camera and size before anything else.

### 8. Hand over
Say briefly how to run it, which files to replace, which placeholders you invented, and the total download size. If a stand-in model or picture is in use, say so plainly. A form or checkout that sends nothing must say it is a preview.

## What makes or breaks a 3D website
- **One object, large.** It should fill half the screen or more. Small objects floating in space look like a mistake.
- **Light is most of the look.** An environment map plus one strong key and one coloured rim. Default lights look like a default.
- **It answers.** Lean towards the cursor, turn on drag, react to a tap. A small answer beats a long animation.
- **One smoothed value drives it.** Scroll sets a number, the number is eased, and the object, camera, text and light all read it. Then scrolling back up works for free.
- **Dark on dark and grey on grey fail.** Give the background a colour or a glow that cuts out the object's edge.
- **It must be fast on an ordinary laptop.** A sharp picture at 20 frames a second is worse than a softer one at 60.
