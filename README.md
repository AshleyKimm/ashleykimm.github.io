# ashleykimm.github.io

My personal website: [ashleykimm.github.io](https://ashleykimm.github.io)

avatar by [avatarsinpixels.com](https://www.avatarsinpixels.com/)

![Avatar frames: facing forward, then walking and standing frames for each direction](images/preview.png)

## Versions

Snapshots of how the site looked over time, newest first. Each update only shows what changed.

### 2026-12-25 — Winter, and a pet cockatiel

Snow falls on every page, the ground is covered, and I got a scarf and boots.

![Winter avatar frames: facing forward, then standing and walking frames for each direction](images/winter/preview.png)

| Home (day) | Home (night) |
| --- | --- |
| ![Snowy home page by day](screenshots/2026-12-25/home-day.png) | ![Snowy home page at night](screenshots/2026-12-25/home-night.png) |

| Experience | Phone |
| --- | --- |
| ![Experience page with snowy ground](screenshots/2026-12-25/experience.png) | <img src="screenshots/2026-12-25/phone-home.png" alt="Snowy home page on a phone" width="260"> |

A cockatiel now follows me around. It preens when we stand still for a while, and shows a random emotion when you click it.

![The cockatiel following the avatar, reacting to clicks, and preening](screenshots/2026-12-25/cockatiel.gif)

![Cockatiel poses: standing, walking, flying and preening, then its faces](images/bird/preview.png)

To switch between the winter and original looks, change `SEASON` in [season.js](season.js).

### 2026-11-22 (later) — Click! to learn more about me

| Click! | After clicking |
| --- | --- |
| ![Click! flashing above the avatar's head](screenshots/2026-11-22-click/home-click.png) | ![Speech bubble expanded with an intro](screenshots/2026-11-22-click/home-about.png) |

### 2026-11-22 — Pixel farm, walking avatar

![Tour: sky intro, walk-in greeting, walking, then down into Projects](screenshots/2026-11-22/tour.gif)

| Home (day) | Home (night) |
| --- | --- |
| ![Home page by day](screenshots/2026-11-22/home-day.png) | ![Home page at night](screenshots/2026-11-22/home-night.png) |

| Experience | Projects |
| --- | --- |
| ![Experience page](screenshots/2026-11-22/experience.png) | ![Projects page](screenshots/2026-11-22/projects.png) |

| Arcade | Phone |
| --- | --- |
| ![Arcade page](screenshots/2026-11-22/arcade.png) | <img src="screenshots/2026-11-22/phone-home.png" alt="Home page on a phone" width="260"> |

### Adding a new version

Take screenshots of the pages that changed into a dated folder, then add a section at the top of
Versions with just those. To capture the full set (every page plus a GIF tour) and keep the ones you need:

```
node tools/capture-screenshots.mjs https://ashleykimm.github.io/ screenshots/YYYY-MM-DD
```

(Needs Microsoft Edge, Node 22+, and Python with Pillow.)
