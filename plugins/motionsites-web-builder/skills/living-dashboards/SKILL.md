---
name: living-dashboards
description: Build a living dashboard, a dashboard set in a real moving scene (a factory floor, a city, a room, a storm) where the numbers run, the controls work and one click sets off the whole screen. Starts from seven finished open-source dashboards, their code and their full build prompts. Use this whenever the user wants a dashboard, admin panel, control panel, control room, monitoring or analytics screen, KPI page, smart home or IoT screen, operations or logistics map, or an app home screen with data, and wants it to look impressive, cinematic, futuristic, 3D or "not like every other dashboard", even if they only say "make me a cool dashboard".
---

# Living Dashboards

Most dashboards made by AI look the same: a sidebar, four cards with a number and a green arrow, a purple line chart. Nobody stops for that, and nobody learns anything from it.

A living dashboard puts the numbers inside the thing they measure. A dairy's figures float around its factory floor, where the bottles are moving. The brightness slider dims the real room behind the glass. Press "Start picking" and the field, the crew, the chart and the messages all answer. This skill gives you seven finished ones with their code. Pick the closest and make it the user's.

## Workflow

### 1. Read the brief
Settle four things. Work them out yourself where you can:
- **Whose screen is it, and what do they decide with it?** A shift manager decides what to fix next. A hiker decides whether to leave.
- **The world:** the real place or object the numbers are about. Trucks: the city from above. A bakery: the kitchen. A SaaS product with no place of its own: give it one that fits its subject (see `references/world.md`).
- **The 4 to 7 numbers that matter.** One is the lead. Leave the rest out.
- **The one action:** the button or control that changes things.

Ask only for what you cannot invent: the real name, real figures if they have them, and a photo of the real place if there is one.

### 2. Pick ONE reference
Pick by what the screen *does*, not by industry.

| Reference | What is alive in it | Pick it for | World | Prompt |
|---|---|---|---|---|
| **Dairy** | Drag and zoom a 3D floor map, open machines and control them; a simulation drives every figure, alarms included | Factories, warehouses, kitchens, data centres, ports: a place with parts to watch | Isometric picture + matching loop | `references/prompts/dairy-dashboard.md` |
| **Vineyard** | A click on the map sets off a chain of updates across every card | Farms, cities, fleets, sites, events: many cards around one map. **The best start for a business dashboard** | Aerial picture + matching loop | `references/prompts/vineyard-dashboard.md` |
| **Smart Home** | Controls change the scene behind the glass: dial, brightness, rooms, music | Homes, hotels, cars, studios, devices: when controlling is the point | Room film | `references/prompts/smart-home-dashboard.md` |
| **Parka 3D** | A real 3D product turns inside the dashboard and flies into the cart | Shops, products, vehicles, hardware | 3D model (three.js) | `references/prompts/parka-3d-dashboard.md` |
| **Closet** | Glass cards glide out of a wall in 3D space | Catalogues, collections, libraries, media | Interior picture | `references/prompts/closet-dashboard.md` |
| **Hiking** | One big title over a gliding landscape, figures around it | Travel, sport, property, one place or one trip | Landscape film | `references/prompts/hiking-dashboard.md` |
| **Weather** | Frosted panels over a storm; one line draws the week | Anything that is a week or a day of one number. The lightest: no JavaScript | One picture | `references/prompts/weather-dashboard.md` |

Say which one you picked and why in one line.

### 3. Start from its real code
Do not rebuild the look from memory; that is how dashboards turn generic. Get the finished one and run it:

```bash
git clone --depth 1 https://github.com/Motionsites-AI/<name>-dashboard.git reference
```

Put it in a temporary folder, outside the user's project.

`<name>` is `dairy`, `vineyard`, `smart-home`, `parka-3d`, `closet`, `hiking` or `weather`. Take a screenshot, read its prompt in full (it is the spec: sizes, colours, timing), then read the code without the embedded fonts:

`sed -E 's/base64,[A-Za-z0-9+\/=]{200,}/base64,CUT/g' reference/index.html`

No network? The prompt alone is enough to rebuild it.

Work on a copy of its `index.html`. In an existing project, port it into that stack and keep the measurements. Remove the "Made with MotionSites" block at the end of the copy. The code and pictures are MIT: keep the reference's `LICENSE` text with the project if you reuse them, and delete the `reference` folder when you are done.

Where a reference and `references/craft.md` disagree (canvas size, text sizes), keep what makes the reference look the way it does, but hold on to these: one lead number that is clearly the biggest, no text under 11 px, nothing cut off. Some references also have buttons that are only there for the picture (a bell, "View all", an expand icon). Don't copy those; each button in yours works.

### 4. Make the world
Read `references/world.md`. The world must be about the user's subject. In order: their own photo or film; a picture you generate; a free photo you are allowed to use. Look at the picture before building on it, and place the cards where it is calm.

Take the colours **from the picture**: panels are a darker or lighter version of its main tone, and the accent is one strong colour already in it. That one rule does more than any other to make the screen look designed.

### 5. Write the numbers as one story
Before the layout, write one small state object with the user's figures and how they depend on each other: `speed up → more output → more rejects → warmer line`. Everything on screen reads from it. Two cards that disagree, or a percentage that doesn't match its parts, kill the illusion at once.

Use the words of the trade (Brix, pasteuriser, pick rate), not "Metric 1" or "Performance". Invented figures are fine in a demo; say so at the end, and never present them as the user's real results.

### 6. Build
Read `references/craft.md` first. Then, in this order:
1. World, full screen, with nothing on it.
2. The cards, still, at 1440×900. Get this right before anything moves.
3. State and the simulation or the real data.
4. The one action and its chain reaction.
5. Opening animation, hover states, phone layout.

`assets/living.js` has the parts that usually go wrong, without a library: counting numbers, a simulation clock, a film loop without a visible jump, a map you drag, pinch and zoom, and a chain reaction. Copy in what you need.

### 7. Check it like the person who uses it
Serve the folder (`python3 -m http.server 8000`), take screenshots and look at them:
- **At 1440×900, 1920×1080 and 390×844:** nothing cut off, nothing sideways, no text under 11 px.
- **Every control:** use it, and check that the figure, the chart and the world all changed.
- **After 30 seconds:** the film has looped without a jump, markers are still on top, numbers are still believable.
- **Every button does something.** Remove the ones that don't.
- **Text over the picture** reads at its brightest spot.
- **Reduced motion**, and the film blocked: the still is there and everything works.
- **The console** is clean and nothing returned 404.

Then look at the first screenshot next to the reference. If yours looks emptier, flatter or more ordinary, fix the world and the colours first, not the cards.

### 8. Hand over
Say briefly how to run it, which figures are samples and where they live in the code, how to connect real data (replace the simulation's tick with their API), and which pictures were generated.

## What makes or breaks it
- **One world.** The picture is the subject, not a wallpaper. If you could swap it for a mountain and nothing would change, it is the wrong picture.
- **One lead number, three sizes of text.** When every card shouts, none is read.
- **Cards at the edges, world in the middle.** Leave at least a third of the scene open.
- **Cause and effect.** A change travels: the thing you touched first, then what depends on it, 100 to 400 ms apart.
- **Few shapes of chart.** One area, one gauge, one set of bars beats six donuts. Each chart answers a question someone has.
- **Calm until it matters.** Small drifting numbers in normal times. Save red, pulses and toasts for when something is wrong.
