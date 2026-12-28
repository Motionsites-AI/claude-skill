# Craft: light, camera, motion, speed

Contents: 1 Light and material · 2 Camera and framing · 3 Motion and scroll · 4 Showing what's inside · 5 Input · 6 Speed · 7 Loading and fallbacks · 8 Common mistakes

## 1. Light and material
- Set `outputColorSpace = SRGBColorSpace` and a tone mapping (ACES Filmic for drama, Neutral for true product colours). Colour textures are sRGB; normal, roughness and alpha maps are not.
- Metal, glass and gloss only show what is around them, so they need an environment map. `RoomEnvironment` through `PMREMGenerator` is a good start. Better: build your own small room from a few bright planes (one large warm above, one tall at the side, one thin strip behind) and bake that. Auvane and Blood Lab both do it.
- Then a key light, and a rim light behind the object in an accent colour. Keep ambient light low, or everything goes flat.
- Use `MeshPhysicalMaterial` for the hero: `clearcoat` for ceramic, lacquer and wet surfaces; `sheen` for cloth and soft skin; `iridescence` for pearl and future looks.
- **Glass:** `transmission` refracts only opaque things drawn in the same canvas. Text that should bend through a bottle must be in the scene as a texture (see Hot Sauce). For glass without refraction, a black, additive, very smooth shell gives just the highlights and costs almost nothing.
- A soft shadow under the object grounds it. A blurred dark ellipse on a plane is enough.
- Bevel hard edges. Real things catch light on their edges; perfect corners look computer-made.

## 2. Camera and framing
- A long lens (field of view 20 to 32) makes products look expensive. Wide angles belong to worlds and speed.
- Set the distance from the object's size on screen, not by eye: `distance = viewHeight / (2 * tan(fov / 2))` for the height you want. Then the object keeps its size when the window changes.
- To place the object beside the text, use `camera.setViewOffset` or move the object, never a canvas that covers half the page. The object can then overlap the layout without being cut off.
- On phones make a separate arrangement: object in the upper half, text below. Do not just shrink the desktop.

## 3. Motion and scroll
- Ease everything with time, not with frames: `value += (target - value) * (1 - Math.exp(-dt * speed))`, and cap `dt` at 0.05 s, so it feels the same at 60 and 120 Hz and does not jump after a hidden tab.
- For scroll, make a tall section with a `position: sticky` stage. `progress = clamp(scrolled / (sectionHeight - viewHeight), 0, 1)`, smooth it once, and compute every pose from it with keyframes. Never start one-off animations from scroll events: they get stuck when people scroll back.
- Leave rests: the object holds almost still while each text is read, and moves between texts.
- Put a tiny idle movement on resting objects (a sway of 1 to 3 degrees). Do not spin the hero forever; people cannot look at it.

## 4. Showing what's inside
- Put all parts on one line, the way the thing is really assembled, and move each along that line only. The eye then puts it back together by itself.
- Give every part one number, 0 (closed) to 1 (apart), and start them a little after each other. Closing is the same curve backwards.
- Turn the line about 30 degrees from the viewer: from the side you see edges, from the front only the first part. On phones turn the line upright.
- Space parts by how much there is to see, not evenly. Give each its own colour or material, or they melt into one shape.
- Labels are HTML. Take the point with `screenPoint()` from `assets/stage.js`, draw a thin line to it, and keep all labels on one or two straight rows (above and below; left and right on phones), so they cannot run into each other. Fade them in once the parts have stopped.
- Name only parts that really exist. If you don't know the insides, say in the hand-over that they are illustrative.

## 5. Input
- Listen with pointer events, so mouse and touch share one path.
- An object that turns on drag needs `touch-action: pan-y` on the canvas, so sideways drags turn it and vertical swipes still scroll the page.
- Do not take over the mouse wheel for zoom on a page that scrolls. Offer buttons.
- Keep a little speed after release and let it fade.
- Everything the pointer can do needs a real button or keyboard path. Give the canvas `role="img"` and an `aria-label`.

## 6. Speed
- Pixel ratio decides the cost. Never use the raw `devicePixelRatio`; cap it at 2, and at 1.5 for heavy scenes. `assets/stage.js` lowers it when frames are slow.
- Many copies of one thing: `InstancedMesh`. Still parts with the same material: merge them. Aim for under 100 draw calls.
- Each full-screen effect (bloom, depth of field, transmission) costs roughly another full draw. One or two is plenty.
- One shadow-casting light at most. For a still scene, bake or fake it.
- Draw only when needed: stop when the canvas is off screen or the tab is hidden, and for scenes that do not move, draw on change.
- Compile before showing: `await renderer.compileAsync(scene, camera)` and draw one hidden frame of each big moment, or the first scroll will stutter.
- Do not create vectors, materials or geometry inside the frame loop.

## 7. Loading and fallbacks
- The headline and button are HTML and visible at once. The 3D fades in when its first frame is ready.
- Put a still picture of the scene behind the canvas. It is the loading state, the no-WebGL state and the sharing picture. Take it from your own finished scene: draw the opening pose once, then `canvas.toBlob()` in the same frame, at 1440×900 and at 390×844, saved as WebP. Show it with the same box and `object-fit: cover` as the canvas so nothing jumps when the 3D fades in.
- Aim for under 5 MB in total for the first screen. Load models for later sections after the first frame.
- `webglcontextlost`: call `preventDefault()`, hide the canvas, show the still.
- Reduced motion: draw the finished pose, no idle movement, no smoothing. Scrolling may still change the pose, because the visitor causes it.

## 8. Common mistakes
| You see | Cause |
|---|---|
| Object is black | Metal or glass without an environment map, or flipped normals |
| Washed-out colours | Colour texture not marked sRGB, or tone mapping applied twice (use `OutputPass` once, at the end) |
| Glass shows nothing behind it | The background is HTML, not in the scene, or it is transparent itself |
| Flickering surfaces | Two faces in one place, or a near plane that is too small |
| Soft, blurry picture | Canvas size set in CSS but not in the renderer |
| Works, then freezes on phones | Memory: textures over 2048 px, or a second renderer |
| Glass has no shine, or black dots | `pow()` of a negative number in a shader. Clamp the base to 0 first |
| Phone page slides sideways | Something waiting off screen widens it. Put `overflow-x: clip` on `html` and `body` |
| Addon errors | Addons from another three.js version than the core |
| Page cannot be scrolled on a phone | `touch-action: none` on a full-screen canvas |
