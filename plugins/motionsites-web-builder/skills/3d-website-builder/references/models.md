# Where the 3D comes from

## 1. The user has a model
Ask for `.glb` or `.gltf`. Convert `.fbx`, `.obj` or `.step` first (Blender does it: `blender -b -P script.py`). Then make it light, see 5.

## 2. Build it in code
Best for anything round, boxy or repeated. It weighs nothing, stays sharp and every part can move.
- **Bottles, jars, cups, caps, lamps:** draw the outline as points and turn it with `LatheGeometry`. Sample it densely and smooth the radius; a spline through few points overshoots and leaves ridges (Hot Sauce has a full bottle).
- **Boxes, phones, cards, cases:** a rounded box or `ExtrudeGeometry` with a bevel.
- **Handles, wires, tubes:** `TubeGeometry` along a curve.
- **Soft shapes:** start from a sphere and push its points with a formula, then `computeVertexNormals()` (the cells in Blood Lab, the aids in Auvane).
- **Labels and print:** a canvas texture or a picture on a slightly larger open cylinder. Wait for `document.fonts.ready` before drawing text.
- **Crowds:** one geometry, `InstancedMesh`, seeded random numbers so every load looks the same.

Build the outline first, look at it from three sides, and only then add material and detail.

## 3. Generate a model from a picture
For animals, people, shoes, food and anything organic. If you have an image-to-3D tool, give it one clean picture: the whole object, plain background, even light, three-quarter view, nothing cut off. If you do not have one, tell the user what picture and what kind of tool to use, and build with a stand-in until the file arrives.

Generated models usually need care:
- They face an unexpected direction. Find the front, then turn the parent, not the file.
- They are not centred or sized. Compute the bounding sphere, centre it and scale it to radius 1.
- Openings may be closed with a skin (handles, rings). Cut them out in the material or in Blender.
- Their materials are flat. Keep the colour and normal maps, set your own roughness and clearcoat.

Only use pictures and models the user owns or that are free to use. Do not rebuild another brand's product, logo or character.

## 4. No 3D object at all
Flat items in real depth can look just as good: `perspective`, `transform-style: preserve-3d` and one good curve (VHS Archive). For books, records, posters, cards and photos this is the better choice, not the second best.

## 5. Make it light
A raw generated model is 15 to 60 MB. Get it under about 4 MB:

```bash
npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 2048
```

- Meshopt files need the decoder: `loader.setMeshoptDecoder(MeshoptDecoder)` from `three/addons/libs/meshopt_decoder.module.js`.
- If `optimize` changes the shape or joins parts you want to move, use only `gltf-transform webp in.glb out.glb` and leave the geometry alone.
- Keep the original file. Look at the result next to it before you ship.

## Stand-ins
The references' models and pictures are MIT, so they may stand in while the user's own are being made. Say so in the hand-over.
