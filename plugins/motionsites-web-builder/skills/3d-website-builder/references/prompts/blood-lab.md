# Sera Lab: a blood-testing laboratory in live 3D

## 1. Overview

Build a single-file landing page for "Sera Lab", a blood-testing laboratory. The first screen is a live three.js scene: procedural red blood cells stream toward and past the camera with Rapier collisions, depth of field, bloom, a grade pass and plasma dust; a large central "hero" cell carries a sharp computer-vision style analysis frame; the mouse moves the camera. Over it: logo, pill navigation, serif headline, frosted-glass card, four notes. On scroll the pinned hero centres on that cell, pulls back, then shrinks into a white frame with a 24 px margin. White sections follow: About, 15 blood tests, two membership cards, FAQ, footer. One HTML document, inline CSS, one inline ES module, no framework.

## 2. Assets and libraries

| # | What | Use | URL |
|---|------|-----|-----|
| 1 | Icon atlas (WebP, 768×768, 4×4 grid of square tiles) | CSS background sprite for all test icons | https://motionsites-ai.github.io/blood-lab/assets/test-icons.webp |
| 2 | three.js 0.187.0 | import map "three" | https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js |
| 3 | three.js addons | import map "three/addons/"; used: postprocessing EffectComposer, RenderPass, BokehPass, UnrealBloomPass, ShaderPass, OutputPass | https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/ |
| 4 | Rapier physics 0.21.0 | import map "@dimforge/rapier3d-compat" | https://unpkg.com/@dimforge/rapier3d-compat@0.21.0/dist/rapier.mjs |

Fonts (both on Google Fonts;embedded as woff2), font-display swap:

- Instrument Serif, weight 400, normal: headings, brand name, metric values, prices. Fallback Georgia, serif.
- Manrope, variable, declared for weights 200-800, normal, Latin and Cyrillic subsets. Weights used: 400, 500, 700, 750, 800. Fallback 'Segoe UI', sans-serif.

Nothing else is requested: the settings (section 9) are an inline object, the logo an inline SVG data URI; membrane texture, glyph atlas and background are generated at runtime.

Head: lang "en"; title "Sera Lab — Blood Testing"; description "Sera Lab. Science reveals what your blood says about your health."; theme-color #12080d; favicon = the logo.

### Logo

40×40 viewBox, a pinwheel of four identical white (#ffffff) leaf-shaped petals around (20,20). Path data:

- M11.7857 0C16.3223 0 20 3.67766 20 8.21429V20C15.4634 20 11.7857 16.3223 11.7857 11.7857V0Z
- M20 20C24.5366 20 28.2143 23.6777 28.2143 28.2143V40C23.6777 40 20 36.3223 20 31.7857V20Z
- M40 11.7857C40 16.3223 36.3223 20 31.7857 20H20C20 15.4634 23.6777 11.7857 28.2143 11.7857H40Z
- M20 20C20 24.5366 16.3223 28.2143 11.7857 28.2143H0C0 23.6777 3.67766 20 8.21429 20H20Z

## 3. Design tokens

Shorthand below: "serif" = Instrument Serif 400; "lh" = line-height; "ls" = letter-spacing; "mt"/"mb" = margin-top/bottom; "bg" = background; "pad" = padding; "min-h"/"max-w" = min-height/max-width; other text is Manrope.

| Token | Value |
|-------|-------|
| Lab red | #e90035 |
| Focus accent | #eb596e |
| Muted surface | #f6f6f7 |
| Text on white | #25232a |
| Hairline | #eae8eb |
| Hero text | #fffdf9 |
| Hero frame, loader, scene clear colour | #11151d |
| Section heading | serif, clamp(47px, 3.2vw, 72px), lh 0.98, ls -0.025em |
| Section grid width | min(65vw, 1480px) |
| Section copy | clamp(14px, 0.8vw, 16px), lh 1.55 |
| Compact copy | clamp(12px, 0.65vw, 14px) |
| Label (kicker) | 10px, weight 800, ls 0.24em, uppercase |
| Section padding | 8vh |

Global: border-box sizing; html and body background #fff; body margin 0, overflow-x clip; page scrollbar hidden; scroll anchoring off; antialiased text. Focus-visible on buttons and summaries: 2px solid #eb596e, offset 4px. Hidden-attribute elements are display none. One breakpoint: max-width 767px.

## 4. Page structure

Body order: hero story section (id top), About (id about), catalogue (id tests), memberships (id memberships), FAQ (id faq), footer, loader overlay.

### 4.1 Hero (desktop)

A section 240vh tall (the scroll track) holds a sticky pin (top 0, height 100vh, overflow hidden, bg #fff). Inside it the frame: absolute, inset = a CSS variable (default 0px), overflow hidden, isolated, bg #11151d. The frame holds the scene container (centred, 100vw × 100vh, transform translate(-50%, -50%) scale(scene-scale variable, default 1), canvas filling it) and the UI layer.

UI layer: absolute, inset 0, z-index 2, colour #fffdf9, pointer-events none (links, headline, card and notes re-enable them), opacity 0 to 1 over 700ms ease once body has class is-scene-ready, transform scale(content-scale variable, default 1). All sizes use the unit U = 100vw / 1944; gutter = 64U.

- Brand (top 5.4vh, left gutter): link to #home, aria-label "Sera Lab — Home"; logo 56U square, gap 25U, "Sera Lab" in serif 34U, lh 1, ls -0.025em.
- Intro block (left gutter, top 33.85vh):
  - Nav pill: inline-flex, pad 4U, bg #fffdf9, radius 0 on the left corners and 24U on the right. Links "Home", "About", "Tests", "Contact" (#home, #about, #tests, #contact): min-h 32U, pad 0 13U, radius 0 left / 19U right, colour #242022, weight 500, 13U, lh 1, 180ms transition. Hover: #db002e on #f1e8e9. Current link (initially Home, aria-current="location"): bg #e90035, colour #fff. Focus-visible: 2px solid #f78499, offset 5px.
  - h1, mt 43U: serif 80U, lh 0.94, ls -0.035em, text-shadow 0 2px 20px rgb(20 0 8 / 18%); three non-wrapping block lines: "Science reveals what your" / "blood says about your" / "health."
- Sample card (top 5.4vh, right gutter): 386U × 500U, pad 32U, radius 42U, overflow hidden, border 1px solid rgb(242 254 255 / 26%), bg linear-gradient 135deg rgb(216 240 241 / 37%) to rgb(218 235 239 / 19%) at 58% to rgb(191 221 227 / 36%), box-shadow inset 0 0 38px rgb(237 255 255 / 40%) and 0 12px 46px rgb(9 25 33 / 9%), backdrop-filter blur(44px) saturate(0.7).
  - h2: serif 26U, lh 0.98, ls -0.015em, text-shadow 0 1px 8px rgb(14 35 43 / 12%): "Sample insights." / "A closer look at your" / "blood profile."
  - Metrics: 2-column definition list, gaps 25U (rows) and 24U (columns), mt 40U. Label: weight 400, 11U, lh 1.3, rgb(255 253 249 / 88%). Value: mt 8U, serif 34U, lh 1, ls -0.025em, lining tabular numerals, unit after a 4U gap on the baseline in Manrope 400 10U rgb(255 253 249 / 59%). Items: "Hemoglobin" 142 "g/L"; "Red blood cells" 4.72 "×10¹²/L"; "Hematocrit" 42.1 "%"; "Platelets" 248 "×10⁹/L".
  - Spectrum: strip 32U from the left, right and bottom, height 130U, flex row, space-between, 32 script-created bars. Bar: 1px wide, full height, origin bottom centre, vertical gradient from the bottom: white 88% up to 49%, transparent 49-51%, white 42% above. Bars with index mod 6 = 3 are peaks: white 85% up to 73%, gap 73-75%, solid white above. Each bar loops scaleY, ease-in-out, infinite: 0%/100% level0 opacity 0.8; 25% level1 0.55; 50% level2 1; 75% level3 0.7. For bar i (0-31), keyframe k (0-3): level = 0.22 + ((47*i + 13*i² + k*(19*i + 31)) mod 79)/100; duration = 4.2 + ((11*i) mod 23)*0.1 s; delay = -0.23*i s. A scan band (18U wide, horizontal gradient transparent to white 14% to transparent, masked to fade out over its top 30%) sweeps every 5.6s linear from -18U to +322U, opacity 0 to 1 (12-88%) to 0.
- Notes (bottom 40U, between gutters): grid columns 210U, 210U, 210U, 1fr, 270U, column gap 80U, top-aligned. Four paragraphs: rgb(255 253 249 / 90%), weight 400, section copy, text-shadow 0 1px 10px rgb(0 0 0 / 35%). The fourth (id contact) is in column 5, right-aligned. Class is-highlighted: colour #fff, text-shadow 0 0 14px rgb(255 198 212 / 90%), 180ms. Texts:
  1. "Every blood sample holds a story. We bring its details into focus, helping you understand the numbers behind your everyday health."
  2. "From routine blood counts to deeper insights, start with the right test."
  3. "Better health conversations begin with understanding your own blood test results."
  4. "Questions about choosing a blood test? Our team can help you plan the next step with confidence."

### 4.2 About

White, text #25232a, pad 16vh top, 8vh bottom, centred.

- Kicker "About Sera Lab" (label, mb 22px).
- h2, width min(90vw, 1360px), section heading, three block lines: "We bring your blood work into focus, from the" / "numbers you check routinely to the details you" / "want to understand better."
- Tiles: 3-column grid, section grid width, mt clamp(50px, 6vw, 95px), border 1px solid #eae8eb, radius 16px, overflow hidden. Tile: min-h clamp(260px, 25vw, 405px), pad clamp(22px, 2.2vw, 36px), column flex, space-between; tiles 2 and 3 have a 1px dashed #eae8eb left border. Top: number in serif clamp(64px, 5.6vw, 110px), lh 0.9, ls -0.035em, then a top-aligned unit label (weight 700, clamp(11px, 0.85vw, 15px), lh 1.25, margin-left 0.35em). First number has min-width 2ch. Bottom: paragraph, max-w 35ch, section copy.

| Tile | Number | Unit | Paragraph | Scan readout |
|------|--------|------|-----------|--------------|
| 1 | 15 | blood tests | Explore a range of tests, from a complete blood count to cholesterol, glucose, and vitamin levels. | 01 / +0.42 −0.16 |
| 2 | 3 | focused panels | Look more closely at thyroid, liver, and kidney function with panels that group related markers. | 02 / +0.36 +0.08 |
| 3 | 4 | key CBC markers | See red and white blood cell counts, hemoglobin, and platelets together in a complete blood count. | 03 / −0.24 +0.51 |

Hover (hover-capable devices): a gradient layer behind the tile content fades in (420ms ease). Five stacked radial gradients, top first: (1) white ellipse 85%×31% at 22% 6%, solid to 51%, then transparent; (2) white 109%×36% at 26% 100%, solid to 53%; (3) white 100%×23% at 110% 44%: white to 16%, 64% white at 36%, transparent at 72%; (4) #850024 105%×32% at 114% 62%, solid to 24%, transparent at 79%; (5) #e90035 78%×72% at 62% 52%, red to 36%, white at 85%. Sizes: 100%, 100%, 135%, 143%×144%, 110%×120%. Positions: 0 0; 0 0; 80% 44%; 80% 20%; 45% 45%. While hovered, layers 3-5 drift over 10s ease-in-out, infinite alternate: at 50% to 100% 96%; 37% 24%; 65% 30%; at 100% to 58% 4%; 98% 86%; 28% 70%. A white scan overlay also fades in (opacity 0.8, 320ms): top 36%, right = tile pad, 48% wide, 25% tall, containing a ruler on its top edge (7px tall, 1px top line, ticks every 20px plus 3px-high ticks every 5px, opacity 0.44), a 24px crosshair with a 12px circle at top 43% / left 16% (opacity 0.58), the readout bottom-right (monospace 600 10px, lh 1.45, ls 0.12em, opacity 0.72) and a 1px horizontal gradient line sweeping from top 10% to 94% every 4s ease-in-out (opacity 0.42 between 18% and 72%, 0 at the start and from 85%).

### 4.3 Test catalogue

White, centred, pad 8vh. Unit T = clamp(0.68px, 100vw / 2284, 1px).

- Intro (section grid width, relative, padding-top 150T): the arc, kicker "Our blood tests" (label, mb 14T), h2 "A closer look at" / "your blood health" (section heading), paragraph "Explore the blood tests available at Sera Lab, from routine blood counts to panels for thyroid function, metabolism, and more." (max-w 56ch, mt 21T, #5e5b67, section copy).
- Arc: seven decorative tiles, 80T square, radius 20%, absolute from the intro's top edge, atlas indexes in order 11, 5, 3, 0, 4, 2, 10. With motion allowed all tiles travel one arc: for angle A, left = 50% + 51%*sin(A), top = 490T*(1 - cos(A)), transform translateX(-50%) rotate(0.8*A). A goes linearly -60° to +60° in 24.5s, infinite (A must be a registered angle-typed custom property); opacity 0 at 0%, 1 from 20% to 80%, 0 at 100%. Tile slot n (0-6) has delay -1.75s - 3.5s*n. With reduced motion they are static at (left, top, rotation, opacity): (10%, 235T, -45°, 0.28); (22%, 105T, -30°, 0.8); (36.5%, 24T, -14°, 1); (51.5%, 0, 1°, 1); (66.5%, 34T, 15°, 1); (80.5%, 125T, 30°, 0.75); (92%, 265T, 45°, 0.26).
- Grid: 3 columns, gap clamp(8px, 0.45vw, 11px), mt 49T, left-aligned. Card: flex row, centred vertically, gap clamp(9px, 0.5vw, 12px), pad 8px, min-h 71T, radius 16px, bg #f6f6f7. Icon: square clamp(39px, 2.4vw, 55px), radius 8px. Title h3: compact copy, weight 800, lh 1.4. Description: same size, mt 3px, #565360. Atlas index = card number - 1.

Cards as number, title: description (13-15 are the preview cards):

1. Complete Blood Count: Red cells, white cells, hemoglobin, and platelets.
2. Lipid Panel: Total cholesterol, LDL, HDL, and triglycerides.
3. Blood Glucose: Measures glucose at the time of sampling.
4. Liver Function Panel: Liver enzymes, bilirubin, and selected proteins.
5. Kidney Function Panel: Creatinine, urea, and estimated filtration rate.
6. Thyroid Panel: TSH and thyroid hormone levels.
7. Iron Studies: Serum iron and markers of iron transport.
8. Hemoglobin A1c: Reflects average blood glucose over recent months.
9. Vitamin D: Measures 25-hydroxyvitamin D in blood.
10. Vitamin B12: Measures circulating vitamin B12.
11. C-Reactive Protein: Measures a marker of inflammation.
12. Electrolyte Panel: Sodium, potassium, chloride, and bicarbonate.
13. Ferritin: Measures a protein that reflects stored iron.
14. Coagulation Tests: Measures how long blood takes to clot.
15. Folate: Measures the level of vitamin B9 in blood.

Expand button (mt 45T, centred): bg #000, white text, 13px weight 750, pad 13px 22px, radius 9px, no border, hover #262626 (180ms). Hidden in the markup, un-hidden by script. Collapsed (default): label "See all blood tests", aria-expanded false, the three preview cards are inert and masked with a vertical gradient (opaque at the top, 45% at 38%, transparent at the bottom); they stay in the layout. Click toggles: "Show fewer blood tests", aria-expanded true, preview cards lose inert and the mask. No height animation.

Sprite: each icon is a square with bg #ede8ea and the atlas at background-size 400% 400%, no-repeat. For index i: column = i mod 4, row = floor(i/4); background-position x = column × 33.333%, y = row × 33.333%. Atlas cells by index (glossy macro renders): 0 red blood cells; 1 amber fat droplets; 2 pale blue sugar crystals; 3 glowing orange liver on black; 4 translucent blue kidney; 5 violet thyroid gland; 6 rusty iron ore; 7 magenta cell surface with bead clusters; 8 golden oil drops with a sun flare; 9 ball-and-stick molecule on black; 10 crimson branching fibre network; 11 teal crystals; 12 orange-crimson globular protein on black; 13 red cells in a white fibrin mesh; 14 green cells with yellow granules; 15 pipette and glass vials (unused).

### 4.4 Memberships

Background #f6f6f7, text #25232a, padding-top 8vh - 32px, padding-bottom 8vh. Header (section grid width, centred, mb clamp(32px, 4vw, 60px)): kicker "Checkup memberships" (label, lh 1, mb 22px); h2 "Make blood testing part of your routine." (section heading, balanced); lead "Choose a yearly checkup or a more frequent look at the markers you want to follow." (max-w 36rem, mt 18px, #625b62, section copy).

Grid: 2 equal columns, width 0.7 × section grid width, gap 0.7 × clamp(16px, 2vw, 30px), centred. Card: column flex, left-aligned, min-h 410px, pad clamp(24px, 3.25vw, 52px), radius 16px, border 1px #e7e0e2, bg #fff. In order: name h3 (serif clamp(34px, 2.6vw, 52px), lh 0.98, ls -0.025em); description (max-w 37ch, margin 14px 0 22px, #625b62, section copy); list (full width, 1px top border in the border colour, padding-top 20px, mb 28px, rows 10px apart, section copy, each row led by a check mark: a 9×5px box with 1.5px left and bottom borders in #e90035, rotated -45°, 10px gap); at the bottom the price (number in serif clamp(44px, 3vw, 64px), then "/ month" in #625b62 section copy, 6px gap, on the baseline, mb 16px) and a link "Membership questions" to #faq (min-h 45px, pad 10px 16px, radius 8px, 13px weight 800, bg #25232a, white text, hover #4a3c46).

- "Sera Essential": "A focused set of blood tests for your annual check-in." List: Red blood cell count; White blood cell count; Hemoglobin; Platelet count; Lipid panel; Blood glucose; Liver function panel; Kidney function panel. Price "$19" "/ month".
- "Sera Plus" (featured): "A wider panel and a second check-in to see how your markers change over time." List: Complete blood count; Lipid panel; Blood glucose; Liver function panel; Kidney function panel; Thyroid panel; Hemoglobin A1c; Ferritin; Vitamin D; Vitamin B12. Price "$39" "/ month". Styling: bg #e90035 plus a radial highlight (ellipse at 110% 110%, #ff91ac to transparent at 68%); all text and check marks white; border and divider rgb(255 255 255 / 22%); button white with #25232a text, hover #f8f6f6.

### 4.5 FAQ

Section grid width, centred, pad 8vh 0, two columns 0.85fr / 1.15fr, gap clamp(36px, 7vw, 120px), top-aligned. Left: h2 "Before your visit." (section heading, max-w 12ch). Right: list with a 1px #eae8eb top border; each item is a native details element with a 1px #eae8eb bottom border. Summary: pad 25px 40px 25px 0, weight 700, section copy, pointer cursor, no marker; a plus icon 6px from the right edge, vertically centred (two 14px × 1px bars, one rotated 90°, which is hidden when open). Summary colour on hover and when open: #aa002c. Answer: max-w 65ch, margin -6px 40px 24px 0, #5e5b67, section copy. Items open independently, all closed at first, no animation.

1. "What’s the difference between Essential and Plus?" — "Essential includes one checkup a year with a focused set of tests. Plus includes two checkups and adds thyroid, blood sugar, iron and vitamin markers."
2. "Which tests are included in each package?" — "Each package lists its included tests above. The blood test catalog explains what each panel measures."
3. "How do I prepare for my blood draw?" — "Preparation depends on the tests included in your visit. Check your appointment instructions or ask the lab what applies to your panel."
4. "When will I get my results?" — "Turnaround varies by test. Ask the lab for the expected timing for your panel when you arrange your visit."
5. "Who can help me understand my results?" — "Bring your results to a healthcare professional who can interpret them alongside your medical history."

### 4.6 Footer

Section grid width, centred, 1px #eae8eb top border, pad 24px 0, flex row, space-between, wrapping, gap 16px 24px, colour #25232a. Left: link to #top (aria-label "Sera Lab — Back to top"), logo 24px rendered black (brightness 0), 10px gap, "Sera Lab" in serif 28px. Right: links "About", "Tests", "Memberships", "FAQ" (#about, #tests, #memberships, #faq), 13px, gap 10px 24px. No underlines; hover #e90035.

### 4.7 Loader and toast

Loader: fixed full-screen overlay, z-index 30, bg #11151d, centred 72px indicator: a ring (1px #5a2332 border, 2px #f0677e top border, one turn per 900ms linear) around the percentage (#fffdf9, 17px, weight 700, tabular numerals, initially "0%"). Steps: 10% at once; +25 when the settings are ready; +25 when Rapier is initialised; build the scene; 90%; render the first frame and start the loop; 100%. Then add is-scene-ready to body, fade the loader out over 500ms, remove it after 600ms. On failure it shows only "The 3D scene could not start. Please reload the page." (#efcbd5, 15px, centred).

If the WebGL context is lost, a toast (fixed, bottom 27px, centred, bg rgb(23 17 28 / 94%), radius 9px, 12px #e1cadb) shows for 3.2s: "The graphics were interrupted. Reload the page to bring the scene back."

## 5. 3D scene

### 5.1 Renderer, camera, lights

Values named here come from section 9.

- WebGL renderer, no MSAA, high-performance, clear colour #11151d, ACES filmic tone mapping at the exposure setting, sRGB output. Pixel ratio = min(devicePixelRatio, quality), capped at 1.35 in the compact hero layout. Canvas aria-label "A live 3D stream of blood cells".
- Perspective camera: fov 37°, near 0.1, far 90, zoom 1.04, start (0, 0, 16), always looking at the hero anchor (0, 0, 1.8).
- Exponential-squared fog with the fog colour and density.
- Three directional lights (key, fill, rim) with the colours, intensities and positions of the light group, and a hemisphere light (sky #b4d5e6, ground #370511) at the ambient intensity.
- Environment map: PMREM (sigma 0.035) of a small scene with bg #10151b and three double-sided unlit cards facing the origin: #d6f1fa ×3 at (7, 9, 4), size 9×5; #ec2942 ×2 at (-7, -3, 3), size 7×8; #9edfea ×2.5 at (5, 4, -8), size 5×9.
- Background: a 1536×864 canvas texture filled #11151d with four radial glows (alpha at the centre, 40% of it at 0.45 of the radius, 0 at the edge): rim colour at (1450, -80), radius 1250, alpha 0.7125; key colour at (1630, 100), radius 620, alpha 0.6375; fill colour at (90, 690), radius 820, alpha 0.316; #0b0d15 at (730, 770), radius 550, alpha 0.6.

### 5.2 Red blood cell geometry

A closed biconcave disc on a latitude/longitude grid, axis = local Z. Ring j of R: phi = π*j/R, r = sin(phi), profile = (1 - dent) + dent*((2.2 + 0.9*rim)*r² - (0.8 + 0.5*rim)*r⁴), half-height = thickness*cos(phi)*profile. Segment i of S: theta = 2π*i/S, irregularity = asymmetry*(0.46*sin(3*theta + 0.4) + 0.26*cos(5*theta - 2*phi) + 0.18*sin(9*theta + 3*phi)); vertex = (d*cos(theta), d*sin(theta), half-height*(1 + 0.6*irregularity) + asymmetry*0.16*r²*sin(4*theta + 2*phi)) with d = radius*r*(1 + irregularity*r). With the shipped values (radius 1.46, thickness 0.53, dent 0.84, rim 1.5, asymmetry 0) the disc is perfectly round and profile = 0.16 + 0.84*(3.55*r² - 1.55*r⁴). Vertex colour (baked dimple occlusion) = 1 - dent*0.68*(1 - smoothstep(r; 0.12, 0.88)). Compute normals, average them across the seam, set the poles to (0, 0, ±1). Resolution S×R: hero 144×80, stream cells 88×48, small cells 24×14.

### 5.3 Material

One physical material for the hero and stream cells: cell colour, roughness, clearcoat and sheen from section 9, metalness 0, clearcoat roughness 0.3, sheen colour #f76579, sheen roughness 0.6, environment intensity = reflection, vertex colours on. Shader additions:

- Membrane texture: 512×512 seamless greyscale value noise (generator seed 91), four tiling octaves with grid sizes 8, 24, 64, 160 and weights 0.18, 0.23, 0.3, 0.29, smoothstep-interpolated; repeat wrapping, trilinear mipmaps. Sampled triplanar in object space, weights |normal|⁴ normalised.
- Albedo: sample at position × textureScale × 0.23; diffuse × mix(1, 0.72 + 0.5*sample, min(3*texture, 1)).
- Bump: sample at position × textureScale as height; perturb the normal with screen-space derivatives, strength = texture.
- Scatter added to the outgoing light: (0.7, 0.018, 0.035) × scatter × (0.4*fresnel + 0.24*backlight); fresnel = (1 - saturate(normal*view))^2.6; backlight = saturate(-normal * normalize(0.6, 0.8, -0.5))².

Small cells use a clone with base colour smallColor and the same shader. Stream cells get a per-instance grey multiplier 1 - tint*variation.

### 5.4 Objects and counts

All randomness uses mulberry32 generators. Capacities: 140 stream cells (65 active), 350 small cells (85 active), 3500 dust points (1000 active), one hero mesh.

- Hero: scale 1.28, anchored at (0, 0, 1.8), rest rotation Euler (-20°, 28°, 34°).
- Stream cells (instanced), generator seed 821, drawn per cell in this order: x in ±12.5, y in ±8, z = -9 - random*28, scale 0.35-1.05, rx 0-π, ry ±1.2, rz 0-2π (skipped for staged cells), then always phase 0-2π, pace 0.65-1.3, tint 0-1, spin ±0.5. The first 13 cells are staged; their x and y are replaced by the lane position, so only (z, scale, rx, ry, rz) matter: (-1.3, 1.07, 0.65, -0.35, -0.45); (-1.7, 1.12, -0.2, 0.5, 0.45); (-7, 1.22, 0.4, 0.75, -0.4); (-1.5, 1.05, 1, -0.2, 0.2); (7.6, 1.32, 0.4, 1.1, -0.4); (5, 1.16, 0.6, 0.3, 0.1); (-12, 0.9, 1.3, -0.5, 0.6); (-11, 1, 0.7, 0.4, 0.6); (-17, 1.05, 0.8, -0.5, 0.3); (-23, 0.7, -0.8, 0.5, 1); (-2.8, 0.64, 0.65, -0.4, 0.3); (-6.5, 0.78, -0.5, 0.6, -0.2); (-10.5, 0.85, 0.4, -0.7, 0.4). Final scale = data scale × (1 + (tint - 0.5)*0.48).
- Small cells (instanced, same generator continuing): x ±12.5, y ±8, z -30 to 11, scale 0.55-1.5, phase, pace 0.7-1.5. Final scale = data scale × 0.085.
- Cells and small cells are also multiplied by a depth growth = smoothstep(z; -56, -34) (entry depth -56 plus the appearance distance 22), so they grow from nothing as they enter.
- Plasma dust (points, additive, no depth write; seed 221): x ±15.5, y ±10.5, z -56 to 13, phase, point scale 0.4-1.7, pace 0.5-1.5. Per frame: z += dt*0.85*pace*3.6; x += dt*0.85*0.13*cos(-145°); y += dt*0.85*0.13*sin(-145°); when z > 18 respawn at z = -58 - random*5 with new x, y. Drawn at x + 0.6*sin(0.25t + phase), y + 0.36*cos(0.35t + phase). Vertex: d = view distance; visibility = smoothstep(z; -56, -32)*(1 - smoothstep(z; 10, 16)); defocus = min(|d - focus|*aperture*90, 5); size in px = clamp(0.035*scale*(canvas height × pixel ratio)/max(d, 1)*(1 + defocus), 1, 55). Fragment: round disc, soft from radius 1 to 0.25; alpha = disc*0.55*exp(-0.018*d)*visibility/(1 + 0.35*defocus); colour #b8d8df × (1.2 + 0.5*disc).

### 5.5 Stream lanes

Stream cell i has a lane (generator seed i*607 + 1049, in this order): outerX = sx*(0.4 + random*0.43), outerY = sy*(0.4 + random*0.43), with sx = +1 if i mod 4 < 2 else -1 and sy = +1 if i mod 4 is even else -1; innerX, innerY in ±0.525; phase 0-2π; frequency 0.7-1.3. coverage = ((7*i mod 10) + 0.5)/10; the cell is peripheral when coverage < 0.62. Sample at time t (τ = t*frequency; width = clamp(0.85 + (spread - 1)*0.15, 0.75, 1.05) = 0.97): x = width*X + 0.9*(0.115*sin(0.24τ + phase) + 0.045*sin(0.51τ + 2*phase)); y = width*Y + 0.9*(0.11*cos(0.21τ + phase) + 0.04*sin(0.43τ + 3*phase)); also their time derivatives. X, Y are the outer pair if the cell is peripheral, has hit the hero or has passed it, else the inner pair. Lane coordinates are fractions of the view half-size at depth z: halfHeight = max(1.5, 16 - z)*tan(fov/2)/zoom, halfWidth = halfHeight*aspect. World position = lane × half-size + an outward peel (sign of the outer lane) of smoothstep(z; 2, 12)*radius*scale*1.35, so cells part around the camera.

### 5.6 Post-processing and frame order

Composer chain in order: render pass; bokeh (focus, aperture, max blur = blur; during its depth render the bg is removed and dust hidden); Unreal bloom (strength 0.25, radius 0.65, threshold 0.85); grade pass; output pass. Grade: chromatic aberration (red sampled at uv + (uv - 0.5)*chromatic, blue at uv minus that); saturation around Rec.709 luminance; vignette v = smoothstep(length((uv - 0.5)*(1.05, 1)); 0.18, 0.73), colour × (1 - vignette*v); animated hash noise added as (noise - 0.5)*grain*0.25. After the composer, depth is rebuilt on the screen buffer (clear depth, re-render the scene depth-only with colour writes off, no bg, no dust) and the vision overlay scene is drawn with depth testing: it stays sharp, unaffected by blur and bloom, yet is hidden by cells in front of it.

Per frame dt = min(elapsed, 0.05 s); bokeh and dust focus = 13.2 + retreat. Mouse parallax: pointer normalised to -1…1 over the canvas, taken only from non-touch pointermove events whose target is the canvas, reset to (0, 0) when the pointer leaves the document. The smoothed pointer follows with factor 1 - exp(-dt/1.5). Camera x = px*25.15*(1 - centering), y = -py*25.15*0.6*(1 - centering), z = 16 + retreat, then look at the anchor.

## 6. Physics (Rapier)

- World: zero gravity, fixed step 1/90 s, 6 solver iterations, max 4 CCD substeps. An accumulator runs fixed ticks (frame delta clamped to 0.1 s); rendering interpolates previous to current pose.
- Bodies: hero, cells and small cells are dynamic, never sleep, CCD on, linear damping 0, angular damping 0.22 (hero 0). Start translation (x*spread, y*spread, z), rotation from the data's Euler angles (small cells: phase, 0.7*phase, phase); lane cells are then placed on their lane for their z.
- Colliders: convex hull of the disc profile sampled with 9 rings × 16 points (one point per pole), scaled by cell scale × max(0.015, depth growth) and rebuilt as the cell grows (when the scale differs by more than 4.5%). Mass: hero 18, others max(0.003, scale³). Restitution 0.58, friction 0.24.
- Flow: each tick a body's velocity is blended toward a target with factor 1 - exp(-0.72*dt). speed = (0.65 cells, 1.1 small cells)*3.6*pace along +Z. Default lateral target, dir = -145°: vx = cos(dir)*speed*0.09 + sin(0.4t + phase)*0.47*0.42 + sin(0.8t + 2*phase)*turb*0.2 + wallX; vy = sin(dir)*speed*0.09 + cos(0.32t + phase)*0.47*0.3 + cos(0.7t + 2*phase)*turb*0.16 + wallY; turb = 2 for cells, 0.18 for small cells; wall = -0.65 × the distance beyond |x| = 18 or |y| = 12.6. Lane cells not targeting the hero use instead: vx = laneDx*halfWidth - laneX*tan*aspect*speed + (targetX - x)*0.55 + outward peel speed; vy the same with halfHeight and no aspect; vz = speed*(1 + 0.126*sin(0.29t + phase)); peel speed = 0.6*u*(1 - u)*speed*radius*scale*1.35, u = clamp((z - 2)/10, 0, 1).
- Hero targeting: a stream cell aims at the hero if it is not peripheral, has not hit or passed the hero, and its aim seed (first value of a generator seeded index*119 + 37) is below 0.74. Its lane position becomes hero anchor + aim offset, shifted upstream by 0.09 × remaining distance against the flow direction; while z < 1.3 its lateral velocity is blended 92% toward (hero + aim offset - position)/travel time, clamped to ±0.8*speed, travel time = max((heroZ - z)/speed, 0.4). Aim offset: initially (0.95*cos(1.7*phase), 0.7*sin(1.7*phase)); after a recycle a random point at radius 1.46*1.28*(0.25 to 0.8), y × 0.8. A cell counts as passed once z > 3.3.
- Spin target: (sin(phase), 0.7*cos(phase), 0.55*sin(2*phase)) × rotation (0.76 cells, 0.55 small), approached with factor 1 - exp(-0.55*dt).
- Recycle when z > 20 + radius*scale, |x| > max(40, 1.6*halfWidth) or |y| > max(30, 1.6*halfHeight): respawn at z = -58 - random*5 (generator seed 1938), random rotation and reset flags, on the lane position (small cells: x within ±11.5*spread, y within ±7.5*spread).
- Hero tether: each tick a damped spring pulls the hero to its anchor and rest rotation: stiffness 1.8², damping 2*0.85*1.8; velocity += (offset*stiffness - velocity*damping)*dt, angular velocity likewise from the shortest rotation error (axis × angle). Below an offset and angle of 0.00015 and speeds of 0.001 the hero is snapped to rest, so it is completely still until hit.
- Impacts: when a contact with the hero starts (at most once per 0.5 s per cell) the cell is flagged as having hit (it moves to its outer lane) and the hero's velocity change in that step is multiplied by 4.2 (linear and angular), then clamped to lengths 2.5 and 2.2. Impact pulse = min(1, max(current, 2*|boosted linear change| + |boosted angular change|)), decaying by exp(-3.8*dt); it feeds the overlay.

## 7. Vision overlay

A flat group copying the hero's position, rotation and scale each frame. Its plane sits at local z = ±(surface depth + 0.37) on the face toward the camera (it flips only when the camera's local z passes ±0.3; the back face is rotated 180° about Y). Surface depth = maximum half-height of the cell profile. All lines are #ffffff line segments, not tone-mapped, depth-tested, no depth write. Half-size h = 1.46*1.43 = 2.0878 local units. Master alpha a = min(1, 1 + 0.2*impact pulse).

- Frame: dashed square of side 2h; dash length h/65, period 3 dash lengths on top and bottom, 4 on the sides; opacity 0.27*a.
- Rulers: on the top and bottom edges 121 outward ticks; length 0.055h every 10th, 0.033h every 5th, else 0.015h; plus solid corner brackets 0.085h long on both edges of each corner; opacity 0.72*a.
- Markers: 7 points (generator seed 513). Start on a circle of radius 0.68*1.46 at angles 2π*i/7 + 0.1. Every 2-5 s of analysis time (2× scene time) each picks a new target at radius (0.4 to 0.9)*1.46 within its own sector (centre i*2π/7, ±40% of the sector) and eases there with smoothstep. Drawn as the four corner brackets of a square of half-size 0.0737 with arms 52% of that; opacity 0.95*a.
- Labels: text "NN ±x.xx ±y.yy ±v.vv" = two-digit marker number, x and y divided by the radius, and v = 0.18*sin(0.7*T + phase) with T quantised to 1/9 s; explicit signs, two decimals. Glyph height 0.11, width and advance 0.066. Position: x = marker x + 1.6*0.0737 (clamped inside the frame), y = marker y + 1.3*0.0737; on overlap with an earlier label it moves up or down in alternating steps of 1.55 × glyph height and a leader line joins marker and label. Behind each label a white rectangle (text width + 0.035 by glyph height) at opacity 0.17*a. Text opacity a.
- Links: each marker joined to its two nearest markers, no duplicates; opacity 0.52*a.
- Scan: a horizontal chord of the cell circle at y = sin(0.8*T)*1.46, drawn twice 0.017 apart (second 98% long); opacity 0.33*a.
- Captions (glyphs 0.83× label size): above the top-left corner at h + 0.12, "MEMBRANE 01 / ORBIT ±dd.dd" (hero yaw in degrees, YXZ order); below the bottom-left corner at -h - 0.19, "NNNNNN FRAMES  07 PTS" (floor(scene time × 24), six digits); bottom-right, right-aligned at 0.75× size, "LIVE / TRACKING", or "IMPACT / TRACKING" while the impact pulse exceeds 0.15.
- Text: one textured quad per character from a runtime glyph atlas (white, weight 600, 48px "Courier New").

## 8. Scroll behaviour

Desktop: 240vh track, 100vh sticky pin, scroll distance 140vh. Raw progress = clamp((scrollY - trackTop)/distance, 0, 1). A smoothed progress p follows it per animation frame with factor 1 - exp(-11*dt) (dt ≤ 0.05 s), snapping within 0.0001; frames run only while it moves. S(a, b) = smoothstep of p between a and b.

| Stage | Value | Effect |
|-------|-------|--------|
| Centering | S(0.10, 0.38) | parallax × (1 - centering): the camera settles on the axis facing the hero cell |
| Retreat | 2.8*S(0.40, 0.72) | camera z = 16 + retreat; focus = 13.2 + retreat; UI layer scale = 16/(16 + retreat), down to 0.851 |
| Framing | S(0.74, 1) | frame inset = 24px*framing on all sides (square corners, white pin around it); scene container scale = max(1 - 2*inset/viewport width, 1 - 2*inset/viewport height), so the canvas covers the inset rectangle undistorted |

The three values are written as CSS variables on the frame. Scrolling back reverses everything; cells keep flowing throughout.

Pause when off-screen: the hero is on screen while scrollY < trackTop + trackHeight and scrollY + viewport height > trackTop. Otherwise, or when the document is hidden, the loop skips simulation and rendering.

## 9. Settings

| Group | Values |
|-------|--------|
| cell | color #aa1025; radius 1.46; thickness 0.53; dent 0.84; rim 1.5; asymmetry 0; roughness 0.42; texture 0.025; textureScale 4.4; clearcoat 0.18; sheen 0.23; scatter 0.5; variation 0.24 |
| flow | count 65; speed 0.65; direction -145; swirl 0.47; rotation 0.76; spread 1.8; turbulence 2; edgeCoverage 0.62; chaos 0.9; sizeVariation 0.48; heroScale 1.28; single false; heroTiltX -20; heroTiltY 28; heroTiltZ 34 |
| particles | count 1000; size 0.035; speed 0.85; turbulence 0.6; opacity 0.55; color #b8d8df; smallCount 85; smallSize 0.085; smallSpeed 1.1; smallRotation 0.55; smallColor #db2c40 |
| physics | enabled true; heroCollisions true; restitution 0.58; friction 0.24; drag 0.72; heroReturn 1.8; heroDamping 0.85; heroMass 18; appearance 22; heroImpact 4.2; heroTargeting 0.74 |
| vision | enabled true; color #ffffff; opacity 1; margin 1.43; offset 0.37; ticks 120; markers 7; speed 2; fontSize 0.11; links 0.52; scan true; labels true; textColor #ffffff; backgroundColor #ffffff; backgroundOpacity 0.17 |
| light | keyColor #dcf5ff; key 3.5; keyX 6; keyY 7; keyZ 5; fillColor #ed1834; fill 1.6; fillX -7; fillY -2; fillZ 4; rimColor #a0e3ee; rim 5.2; rimX 5; rimY 5; rimZ -8; ambient 0.28; reflection 0.5; glow 0.75 |
| camera | fov 37; focus 13.2; aperture 0.0023; blur 0.013; dof true; parallax 25.15; parallaxSmoothing 1.5; zoom 1.04 |
| effects | bg #11151d; fogColor #2b2c3b; fog 0.022; bloom 0.25; exposure 1.05; vignette 0.36; grain 0.025; saturation 1.08; chromatic 0.0006; quality 1.75 |

## 10. Interactions

- Hero links (brand and nav): a plain click does not jump; aria-current="location" moves to the nav link with the same target; the target is focused without scrolling; the note that is the target gets is-highlighted, the others lose it (so only "Contact" highlights a note). On desktop #home and #contact do not scroll; #about and #tests scroll into view smoothly (instantly with reduced motion). In the compact layout every link scrolls, "Home" to the start of the hero. Footer and membership links are plain anchor jumps.
- About heading reveal (motion allowed only): lines start at opacity 0. When 25% of the heading is visible each line animates from opacity 0, translateY(0.3em) over 720ms cubic-bezier(0.2, 0.65, 0.25, 1), delays 0, 150ms, 300ms. When the heading fully leaves the viewport it resets and replays on re-entry.
- Count-up (motion allowed only): tile numbers start at 0. When 25% of the tile grid is visible they run for 1400ms with eased = 1 - (1 - t)², showing floor(target × eased), ending at 15, 3, 4. When the grid fully leaves the viewport they reset and replay next time.
- Reduced motion: no line reveal or count-up (final numbers shown), static arc tiles, no tile gradient drift or scan sweep, spectrum bars frozen at level 0 without the scan band, loader ring still. The 3D scene keeps running.

## 11. Responsive rules

At max-w 767px:

- Tokens: mobile gutter clamp(16px, 5vw, 24px); section grid width = 100% - 2 gutters; section heading clamp(36px, 8.5vw, 52px); section copy 15px; compact copy 14px.
- About: h2 at grid width, lh 1.05, balanced; tiles in one column (mt 36px, min-h 190px, gap 24px, pad 24px, dashed top border instead of left, number 64px). On touch devices the first tile always shows its gradient (opacity 1) and scan overlay (0.65).
- Catalogue: intro padding-top 105px; arc tiles clamp(29px, 8vw, 48px), orbit left = 50% + 44%*sin(A), top = 110px*(1 - cos(A)) (static top = listed value × 0.21px); grid one column, mt 28px; card pad 9px 12px, icon 44px; button min-h 44px.
- Memberships: kicker gap 12px; one column at grid width, gap 16px; card min-h auto, pad 24px; footer and button full width.
- FAQ: one column, gap 24px; heading unconstrained; summary pad 18px 32px 18px 0; answer margin 0 24px 18px 0.
- Footer: column, left-aligned, gap 12px; nav links min-h 44px.

Compact hero (max-w 767px, or coarse pointer with max-height 480px; "compact layout" elsewhere) replaces the pinned transition with normal flow:

- Story section: height auto, bg #12080d; pin and frame static, transparent, auto height. Stage height = max(520px, 82svh).
- Scene container: at the top, full width, stage height, no transform, bg radial-gradient (ellipse at 63% 64%: #773044, #311524 43%, #12080d 78%), plus an overlay gradient top to bottom: rgb(18 8 13 / 76%), rgb(18 8 13 / 12%) at 50%, transparent at 75%, #12080d.
- UI layer: always visible, unscaled, relative, pad: stage height (top), gutter (sides), 30px (bottom). Brand absolute at top 12px (min-h 44px, gap 10px, logo 36px, text 29px). Intro absolute at top 64px between the gutters: nav pad 3px, radius 0 24px 24px 0; links min-h 44px, horizontal pad clamp(10px, 3vw, 18px), radius 0 21px 21px 0, 13px; h1 max-w 14ch, mt 22px, clamp(39px, 11vw, 62px), lh 0.95, balanced, free wrapping, text-shadow 0 2px 18px rgb(20 0 8 / 60%).
- Below the stage: sample card in flow, full width, auto height, pad 22px, radius 20px, bg linear-gradient 145deg #4b2f3d, #241722 62%, #3b2c35, inset glow rgb(237 255 255 / 12%), no backdrop filter; title 30px, lh 1; metrics gap 18px 12px, mt 23px, labels 12px, values 29px (mt 5px), units 11px at 76%; spectrum in flow, height 62px, mt 15px, scan band 18px wide crossing the full width. Then the notes in 2 columns (gap 18px 16px, mt 24px), contact note left-aligned.
- Scene: camera zoom = 1.04 × min(1, aspect/0.78); a view offset moves the image down by 15% of the canvas height. Scroll progress = (scrollY - section top)/(0.72 × stage height); centering and retreat still drive the camera; no inset or scaling. Touch does not move the camera.

## 12. Checklist

- Hero cell with a sharp analysis frame occluded by nearer cells; cells stream, collide, recycle; hero recoils and settles.
- Parallax, three scroll stages, pause off screen; count-up; masked preview cards; texts verbatim; URLs and fonts from section 2; mobile and reduced-motion rules; no editor panel.