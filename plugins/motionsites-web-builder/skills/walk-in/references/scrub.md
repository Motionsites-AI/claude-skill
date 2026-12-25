# The scroll engine

Every scroll-driven reference uses the same kind of engine. Copy it from the finished page of **the reference you picked** rather than rewriting it from memory, because each one has extras its prompt relies on (Barbershop Walk-In adds smooth scrolling and repeated-frame skipping, Alpine Tower Ride handles several clips). To understand the idea first, `https://raw.githubusercontent.com/Motionsites-AI/gym-flythrough/main/index.html` is the shortest one to read.

This page explains the idea. Where it and your reference's prompt disagree on a number or a formula, the prompt wins: those values are tuned to that film and layout.

## How it works
1. **Scroll becomes a time.** `target = scrollY / (scrollHeight - innerHeight)`, eased every animation frame (`p += (target - p) * k`), then scaled to the length of the walk in seconds. Under reduced motion, skip the easing.
2. **Time becomes a film frame.** A small table maps walk time to film time, so the film can hold still while cards appear, then move again.
3. **Frames are decoded once, in a worker.** Fetch the mp4 as an ArrayBuffer, demux it with mp4box.js, decode with `VideoDecoder`, draw each frame to an `OffscreenCanvas`, and post it back as a JPEG blob. Send frame count and fps first.
4. **The page keeps a small window of frames ready.** Turn blobs into `ImageBitmap`s on demand and keep about 36 around the current frame, closing the ones farthest away. Ask for a few frames ahead in the scroll direction.
5. **Draw two frames, blended.** Draw frame `floor(x)`, then the next one on top with `globalAlpha = x - floor(x)`. Slow scrolling then looks smooth instead of stepping.
6. **Everything else reads the same time.** Labels, cards and buttons each have a time window and fade or move inside it.

## Mistakes that break it
- **Scrubbing a `<video>` with `currentTime`.** Films from video models often have one keyframe, so every seek decodes from the start. It stutters and falls behind the scroll.
- **A relative URL in the worker.** A Blob worker has no base address. Pass it `new URL('assets/walk.mp4', location.href).href`.
- **Opening the file directly.** `fetch` fails on `file://`. Serve the folder.
- **No poster.** Decoding takes a second or two. Show the poster picture under the canvas until the first frames are ready, and leave it there if `VideoDecoder` is missing (older browsers).
- **Keeping every frame as a bitmap.** That is gigabytes of memory. Keep blobs, and only a small window of bitmaps.
- **Decoding at full size on phones.** Decode to 1280×720 when the shorter screen side is under about 820 px.
- **Repeated frames.** Generated films sometimes repeat a frame, which shows as a hitch. Barbershop Walk-In's prompt shows how to find and skip them.
- **A loop that never loops.** If an idle clip is exactly as long as its loop point, playback ends before the cross-fade starts and the picture freezes. Also restart on the `ended` event.
- **Several clips at once.** Load them in walk order, two at a time, and hold a clip's last frame until the next clip starts (see Alpine Tower Ride).

## Not every walk needs it
- **Chaverse Tea House** just plays its film once on load, faster than real time, then reveals the page. Use that when the user wants something light.
- **Ghost Gallery** is a real three.js room with no film at all.
