# Getting the walk film and pictures

The film decides how good the site is. There are three ways to get it, and you tell the user which you used.

- The user has footage: **A**.
- No footage, and you have image or video tools: **B**. Stills are cheap, so make them and show them. Video generation costs the user real credits, so ask before running it; if you cannot ask, don't.
- Otherwise: **C**, so there is a working site today, plus a shot list for the real media.

## A. The user has footage
A phone walk-through works if it is one steady forward move with no cuts.
- Trim to the best 4 to 8 seconds: start outside or at the door, end on the spot that sells the place.
- Export H.264, 1920×1080, 25 or 30 fps, no audio. Around 100 to 200 frames is ideal; every frame is decoded in the browser, so a 30 second film is too heavy.
- Export the first frame as the poster: `ffmpeg -i walk.mp4 -frames:v 1 -q:v 2 poster.jpg` (then WebP at about 1920 px wide if you can).
- Shaky footage: ask for a retake or stabilise it first. A shaky scrub feels broken.
- Photos of the place become the stops' stills, the story picture and the service cards.

## B. Generate it
This is how the seven references were made.
1. **Stills first.** Make one picture per stop, all in the same style: same lens, same light, same time of day, same materials. For example: street front at night, doorway, the aisle, the chair. Make them 16:9, about 2700×1520.
2. **Then clips between stills.** Use an image-to-video model that accepts a **start frame and an end frame**. Clip k starts on still k and ends on still k+1. Ask for "one continuous forward camera move, no cuts, no people walking through the frame", 4 to 6 seconds, 1920×1080.
3. **Check the joins.** Compare each clip's last frame with the next clip's first frame. If they differ, regenerate; a visible jump at a join ruins the walk.
4. **Idle loops** (a barber shaving, steam rising) are clips whose start and end frame are the same still. Loop them by cross-fading two players a little before the end.
5. Cut-out pictures on a clear background (products, people for cards) are easiest to generate as one sheet on a flat colour and crop in CSS, as the references do.

If you cannot generate media yourself, write the user a short shot list: one line per still and one per clip, ready to paste into their image and video tools.

## C. Stand-in media (so there is a working site today)
The seven reference repositories are MIT licensed, pictures and films included. Build with a reference's media from
`https://motionsites-ai.github.io/<reference>/assets/<file>` (the exact files are listed in its prompt), get the site working, then swap in the user's media when it exists.

A stand-in is from another business, so handle it honestly:
- **The walk film:** use it as it is, with a small visible tag on screen such as "Stand-in film". You may take the film from a different reference than the one whose layout you follow if its place is closer to the user's (a big room, a building, a narrow shop).
- **Every other picture slot:** do not use the reference's pictures where they would contradict the user's trade (a shave photo on a coffee site). Use a plain tone panel or gradient the same size, with a short label of what belongs there.
- **Always include a shot list** in the hand-over: one line per still and per clip the user needs to make or film, in order.
- Keep a short credit file with the stand-in media (`assets/CREDITS.txt`: from Motionsites-AI/<reference>, MIT).

## File rules
- Keep the film as the model or camera made it. Do not re-encode it unless the size is unusable.
- The poster must be the film's first frame, or the picture jumps when the film takes over. WebP or JPEG are both fine; keep the file name the same everywhere the code uses it.
- Put media in `assets/` with short names (`walk.mp4`, `poster.webp`, `idle.mp4`).
- Remote media must be served with `Access-Control-Allow-Origin: *`, because the film is fetched inside a worker. GitHub Pages does this.
