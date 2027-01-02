---
name: walk-in
description: 'Build a "walk-in website": a site whose first screen walks the visitor into a real place (a shop, cafe, gym, salon, hotel, showroom, gallery, building) by scrolling or dragging, instead of showing them a photo. Starts from seven finished open-source walk-in sites and their full build prompts. Use this whenever the user wants a website for a physical place or local business and wants it to feel immersive, cinematic, 3D, like a tour, a walkthrough or a fly-through, or asks for a scroll-driven video hero, "walk into my shop", "virtual tour landing page", or anything similar, even if they never say "walk-in".'
---

# Walk-In

A walk-in website opens on the outside of a place and lets the visitor move into it: down the aisle, through the door, up the tower. Scrolling is walking. It works because people judge a place by being in it, and a photo grid never gives them that.

The trick is not 3D modelling. Almost every site here is a short film of a camera move, decoded frame by frame and tied to the scroll position, with the page's text and buttons placed over it at the right moments. This skill gives you seven finished examples of that, with the exact prompt that builds each one. Your job is to pick the closest one and make it the user's place.

## Workflow

### 1. Read the brief (decide, don't interrogate)
Settle these quickly:
- **The place:** what it is, its name, and the one thing a visitor should do at the end (book, visit, buy, call).
- **The walk:** where it starts (usually outside) and where it ends (the spot that sells the place: the chair, the counter, the view).
- **Media they already have:** a walk-through video, photos, or nothing.

Ask only for what you cannot invent: the real name, and whether they have footage. Never make up real facts about a real business (prices, address, opening hours, reviews). Use clearly marked placeholders and list them at the end.

### 2. Pick ONE reference
Read the row, then pick the one whose *walk* matches, not the one whose industry matches.

| Reference | The walk | Pick it for | Prompt |
|---|---|---|---|
| **Barbershop Walk-In** | One scroll-scrubbed film from the street, through the doors, to the chair. Then a full landing page slides over it (story, services, price list). | Most local businesses: salons, clinics, studios, cafes, shops. The safest default. | `references/prompts/barbershop-walk-in.md` |
| **Gym Flythrough** | One film that flies down a room, holds while plan cards appear, then rises to an overhead view. Everything is driven by one time value. | Gyms, venues, offices, showrooms: one big room and a few offers to show inside it. | `references/prompts/gym-flythrough.md` |
| **Alpine Tower Ride** | Several stops (stills) joined by short flight clips: outside, entrance, lobby, upper floors, roof. A counter and labels follow the ride. | Buildings, hotels, real estate, anything with floors or several distinct spaces. | `references/prompts/alpine-tower-ride.md` |
| **Chaverse Tea House** | A short film plays once on load and walks in, then lands on a product slider. No scroll scrubbing. | Restaurants, cafes, bars, brands with a few signature products. The lightest to build. | `references/prompts/chaverse-tea-house.md` |
| **Ghost Gallery** | A real 3D room (three.js): walk a curved hall by scroll or drag, click an item to open it, add to bag. | Galleries, print shops, portfolios, small stores with 6 to 20 items. Needs only pictures of the items, no film. | `references/prompts/ghost-gallery.md` |
| **Bakery Tour** | Free movement between rooms with a minimap, and live switches that change the scene (lights, ovens). | When the place itself is the product and the user wants an interactive tour. The most work. | `references/prompts/bakery-tour.md` |
| **Climbing Gym** | The same free movement as Bakery Tour, through a climbing gym: a dollhouse with the roof off, five live switches (lights, holds, front door), then a walk through five stops with W/S or the scroll wheel. Dots on walls, classes and gear build a day pass. | An interactive tour of a gym, club, studio or shop with several rooms, where visitors put together a pass, a class or an order. As much work as Bakery Tour. | `references/prompts/climbing-gym.md` |

Tie-breaks: a place that takes bookings or has a price list goes to Barbershop Walk-In; a place with a few signature products goes to Chaverse Tea House. Say which one you picked and why in one line. If nothing fits, use Barbershop Walk-In.

### 3. Read the reference prompt in full
It is the spec: every size, colour, timing and behaviour. Most end with an acceptance checklist; where one is missing, step 7 is your checklist. Read all of it before writing code. The finished site for each is public, so when the prompt leaves a doubt, look at the working code:
`https://raw.githubusercontent.com/Motionsites-AI/<reference>/main/index.html`

Those pages embed their fonts as base64, which is most of the file. Cut it before reading, for example `curl -s <url> | sed -E 's/base64,[A-Za-z0-9+\/=]{200,}/base64,CUT/g'`.

### 4. Plan the walk
Write the walk as 3 to 6 stops before building, one line each: what the camera sees, and what the page says or offers there. The last stop carries the call to action. Show this plan to the user in a few lines; it is the cheapest moment to change direction. If you cannot ask, put the plan in the hand-over instead.

### 5. Get the media
The film is the site. Read `references/media.md` now: it covers using the user's own footage, generating the stills and clips, and building with the reference's media as a stand-in so the user sees a working site today.

### 6. Build
- In an existing project, build inside it in its stack. Otherwise one self-contained `index.html` with inline CSS and JavaScript, and the media in `assets/`.
- Follow the reference prompt section by section. Change the brand, copy, palette, fonts and stops. Keep the layout logic and the timing maths: they are what make it feel right.
- Keep the scroll engine as it is, copied from the reference you picked. `references/scrub.md` explains how it works and the mistakes that break it. Read it before touching the film code.
- Some numbers belong to the reference's film, not to the design: loop points, the focus point that keeps the subject in frame on phones, crops, and fades timed to something in the picture. Retune those for the film you actually use.
- If you change the display font, the sizes change with it. A narrower or wider face needs its headline sizes scaled by the width difference, and every one-line headline rechecked for overflow.
- Libraries the reference loads from a CDN can stay there at the same pinned version, or be saved into `assets/` if the site should call no other server.
- Text sits over moving pictures, so give it a gradient or a panel behind it and check it stays readable at every stop.

### The action at the end
The last stop's button has to do something real, because that is the whole point of the walk.
- Use what the user has: a link to their booking tool, a `mailto:`, a phone number, or a form that posts to their form service.
- If you don't know it, leave one clearly marked setting for it and say so in the hand-over.
- Never show a made-up "You're booked" confirmation. A form that sends nothing must say that it is a preview.

### Placeholders
Anything you invented about a real business goes on the page in [square brackets] (or as an obviously sample value where a number is needed), and in a list in the hand-over.

### 7. Check it like a visitor
Serve the folder (`python3 -m http.server 8000`), because the film is fetched by a worker and will not load from a double-clicked file. Then:
- Scroll slowly from top to bottom and back up. The film must follow the scroll both ways with no jumps, and every label and button must come and go at its stop.
- Before the film has decoded, the poster picture must already be on screen. No black screen. Setting the poster as the stage's CSS background as well as drawing it guarantees this.
- Try a phone-sized window, and reduced motion.
- The console must be clean.
If you can take screenshots, take one at each stop and look at them.

### 8. Hand over
Tell the user, briefly: how to run it, which files to replace with their own media, and every placeholder you invented. If you used a reference's media as a stand-in, say so plainly.

## What makes or breaks a walk-in
- **One continuous move.** A walk with a cut in it stops feeling like walking. Each clip must start on the exact picture the previous one ended on.
- **One time value drives everything.** Scroll sets a time; the film frame, every label and every button read that same time. That is why scrolling up plays it all backwards for free.
- **Never scrub with `video.currentTime`.** It stutters. Decode the frames once and draw them (see `references/scrub.md`).
- **Never re-encode the film** unless you must. Recompression softens it and can shift frames away from the stills they are meant to match.
- **End on an action.** The walk is the hook, not the page. The last stop needs a button.
