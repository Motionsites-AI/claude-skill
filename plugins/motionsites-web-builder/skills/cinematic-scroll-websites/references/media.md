# Getting the film

The film decides how good the site is. The text and buttons are always real HTML on top of it: never bake words into a picture.

## 1. Stills first
Make one still per scene joint (a story of 4 clips needs 5 stills), 16:9, at the highest resolution you can.
- Write one **style line** (light, lens, material, background, colour) and repeat it word for word in every still's prompt.
- Pass the previous still as a reference picture when you make the next one, so the subject stays the same object.
- Leave the empty space where the text will sit. Say it in the prompt: "large empty area on the left third".
- Ask for "no text, no logos, no watermarks".
- Look at every still before you use it. Wrong hands, melted parts, a changed object: make it again. A weak still makes a weak clip.

## 2. Clips between stills
Use an image-to-video model that takes a **start picture and an end picture**. Clip k starts on still k and ends on still k+1, so the clips join with no cut.
- Describe one move only: what the object does and what the camera does. "One continuous shot, no cuts."
- 4 to 6 seconds each, 1080p, no sound.
- Extract a few frames from each clip and look at them. Check the first and last frame against the stills, and the middle for objects that morph into something else.
- If a join is visibly off, make the stills from the clips: take each clip's real last frame as the next clip's start picture.

## 3. Code instead of film
Not everything needs a film. A drawn line, particles, an SVG that builds itself, a three.js object that turns: when the story is about something abstract (energy, sound, money, data, time), code is often better than video. It is also sharper and lighter. One film plus one coded moment beats two weak films.

## No image or video tools?
Build the site with drawn or coded scenes that stand on their own, and hand over a shot list: one ready-to-paste prompt per still and per clip.

## Files
Put media in `assets/` with short names. Save stills as WebP or JPEG around 1920 px wide (they are the posters). Models hand back heavy clips (about 9 MB each), so make web copies and keep the originals out of the site:

```
ffmpeg -i original.mp4 -an -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -movflags +faststart assets/clip-1.mp4
```

Make a 1280 px wide copy of each clip for phones the same way (add `-vf scale=1280:-2`). Aim for 15 MB of film or less in total on desktop.
