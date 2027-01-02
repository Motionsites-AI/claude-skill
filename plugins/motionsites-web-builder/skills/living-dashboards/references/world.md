# The world behind the numbers

Contents: 1 Choosing it · 2 Making the picture · 3 Making it move · 4 When you cannot make pictures · 5 Laying cards over it · 6 File sizes

## 1. Choosing it
Ask: where would you stand to *see* these numbers happen?

| Subject | World |
|---|---|
| Deliveries, taxis, fleets | The city from above at dusk, streets lit |
| Restaurant, bakery, coffee | The kitchen or the bar in working light, or an isometric cut-open of the shop |
| Warehouse, factory, lab | Isometric floor with every station visible |
| Energy | Wind farm, solar field or dam from the air |
| Gym, sport, health | The track, the pool, the trail |
| Hotel, property | The building at evening with windows lit, or the room |
| Online business, SaaS, finance | A place its customers would recognise: a shop's stock room, a printing floor, a harbour for trade, a greenhouse for growth. Not glowing globes, servers or code rain |
| Music, media | The stage, the studio, the record shelf |

Pick the camera to match the reference: **isometric** for places with parts (Dairy), **straight or three-quarter from the air** for land and cities (Vineyard), **eye level, wide** for rooms (Smart Home, Closet) and landscapes (Hiking, Weather).

## 2. Making the picture
Use the best image tool available. 16:9, at least 2400 px wide. Say what is where, because the cards need room:

> Aerial three-quarter view of [place], [time of day and light], [main colours]. The [main thing] sits slightly right of centre. Calm, darker, less detailed areas on the left third and along the bottom. Photorealistic, natural colours, no people close up, no text, no logos, no interface.

Isometric floors:

> Isometric view from high above of a [place] on a plain [cream] floor that runs off every edge, no walls. Back left: [station]. Back right: [station]. Front left: [station]. Front centre: [station]. [Coloured pipes, belts or paths] connect them. Everything stands inside the central 60% of the width, with empty floor around it. Soft even light, photoreal miniature look, no text, no labels.

Ask for a floor colour and use the **same colour as the page background**, then fade the picture's edges with a mask. The picture melts into the page and has no frame.

Check the result before building: wrong text, melted machines, extra wheels, and mistakes someone in the trade would laugh at (roasted beans in the hopper for raw ones). Generate again rather than hide it under a card.

## 3. Making it move
Only small things move: steam, traffic, leaves, water, bottles on a belt. The camera stays still or glides very slowly.

If you have a video tool, give it the finished picture as the **first and last frame**, and ask for a locked camera and just those movements, 5 to 10 seconds. Then the film lines up with the still, and markers stay in place. **Compare their colours too:** films often come back a little darker, which shows as a dip when they fade in and as a visible box against the page. Put a frame next to the still, and correct the film with ffmpeg (`curves` or `eq`, and tag it `-colorspace bt709 -color_primaries bt709 -color_trc bt709`) until you can't tell them apart. Look at frames from 1, 2.5 and 4 seconds side by side: with the same first and last frame, some tools return a film in which nothing moves. Then leave it out and move things in code, as below. Play a good film with the two-player loop in `assets/living.js`.

No video tool? Move the still in code, lightly: a slow 3% zoom, two soft cloud or mist layers drifting at different speeds, a lamp that flickers, dots travelling along a road or pipe as an SVG path over the picture. Dots on real routes look better than most generated films.

**Things that travel on the picture** (vans, trains, boats, people):
1. Lay a grid over the picture with numbers every 5% and take a screenshot. Read the points of each road or path from it.
2. Write each route as a list of points in fractions of the picture, one per bend, and join routes where roads meet.
3. Draw the routes in a bright colour over the picture and look. Move the points until every line lies on its road. Only then hide them.
4. Move each thing along its line by distance, turn it to the line's direction, keep a gap between two on one road, and give each side of the road its own line.
5. Draw them in the picture's own box, so they zoom with it, and in the picture's light: at dusk a van has lamps and a soft shadow.

## 4. When you cannot make pictures
In order:
1. Ask the user for one photo of their place. A phone photo from the right angle works.
2. Use a photo with a free licence that you can download, and credit it. Save it in the project; do not hotlink.
3. Use a 3D scene in code if the subject is simple shapes (shelves, containers, buildings as blocks). Light it properly.
4. The reference's own picture, only as a clearly named stand-in, with the prompt for the right picture written in the hand-over.

Never draw the world as rough SVG shapes and call it finished.

## 5. Laying cards over it
- Glass works when the picture behind it is blurred and has one tone: `backdrop-filter: blur(18px) saturate(1.15)` with a panel of the picture's own dark (`rgba(31,20,10,.8)`) or light (`rgba(244,240,233,.94)`) colour. Plain white at 10% over a busy photo is unreadable.
- Dark text on light panels or light on dark. Not white text straight on a bright sky.
- No black gradient over the whole picture to rescue the text. Move the card or choose a calmer picture.
- Put markers in percentages of the **picture**, inside a box that has the picture's shape and covers the screen. Then they stay on the right building at every window size.

## 6. File sizes
Picture: WebP, 2400 to 3072 px, quality 75 to 85, under 600 KB where possible; a detailed city may need 800 (`cwebp -q 80` or Python's Pillow, if your ffmpeg has no WebP). Film: H.264, 1920×1080, no sound, `-crf 24 -movflags +faststart`, under 8 MB. Show the still first, fade the film in when it plays.
