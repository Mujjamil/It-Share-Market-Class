# LT Share Market Academy

A responsive website for Lalit Thakur’s stock market classes in Pune. Visitors can explore courses, watch short classroom clips and request a free demo through WhatsApp.

![LT Share Market Academy homepage featuring Lalit Thakur and an illustrative NIFTY 50 chart](docs/homepage.jpg)

## Run locally

Use **Node.js 22.12 or later** and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [localhost:5173](http://localhost:5173/). Press `Ctrl+C` in the terminal to stop the server. Local development requires no API keys, database or environment file.

## Features

- Select a course name to open its category, browse cards by category or search 57 topics across ten courses.
- Review class benefits, academy partners and planned branches directly on the site.
- Explore illustrated examples of order placement, chart analysis, trade setups and position sizing.
- Hover over a Reel or tap it on mobile to play a muted 10-second preview. Follow its title to watch the full clip on Instagram.
- Start a demo inquiry from a course card with the selected course already filled in.
- Navigate by touch or keyboard and use the system’s reduced-motion preference to limit animations.

### How inquiries work

The form opens WhatsApp with a prefilled message. The visitor reviews and sends it, then the academy confirms availability. The website does not store submissions or reserve a class automatically.

## Build and test

```sh
npm run build
npm test
npm run test:mobile
```

Run the build again after source changes. Both Playwright suites use the current `dist/` folder, start a temporary preview server and intercept the WhatsApp handoff so tests do not send messages.

| Command | Purpose |
| --- | --- |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Inspect the latest build locally. |
| `npm test` | Check layout, course search, demo forms and Reel playback at four viewport widths. |
| `npm run test:mobile` | Exercise touch interactions across 13 phone and tablet layouts in portrait and landscape. |
| `npm run covers` | Regenerate the three 1080 × 1920 Reel covers in `public/covers/`. This overwrites the existing JPEGs. |

The tests and cover generator use **Google Chrome** through Playwright’s `chrome` channel. Install Chrome before running them. The tests save screenshots under `/tmp/` and use browser emulation for mobile checks.

## Project guide

Built with React 19, Vite 8 and Tailwind CSS 4. GSAP and ScrollTrigger handle animations. Icons come from Lucide, and DM Sans is bundled locally through Fontsource.

| File or directory | What to edit |
| --- | --- |
| [courses.json](courses.json) | Course titles, summaries, topics and filter categories. Each ID matches an illustration in CourseVisual.jsx. |
| [src.jsx](src.jsx) | Navigation, mentor details, reviews, contact links and WhatsApp inquiries |
| [Media.jsx](Media.jsx) | AI classroom illustration, Reel IDs, covers and playback |
| [CourseVisual.jsx](CourseVisual.jsx) | SVG examples for each course |
| [style.css](style.css) | Typography, colours, section layouts and responsive rules |
| [index.html](index.html) | Page title, description, favicon and hero image preload |
| [public/](public/) | Portraits, logo, backgrounds, Reel previews, stills and covers |
| [covers.mjs](covers.mjs) | Cover design, frame placement and export settings |
| [check.mjs](check.mjs) and [mobile-check.mjs](mobile-check.mjs) | Browser tests |
| [vite.config.js](vite.config.js) | React and Tailwind plugins |

### Updating content

- **Courses** — Keep the course list, filter categories and corresponding visuals in the same order. Course and topic totals are calculated from the course list.
- **Contact details** — Update the phone number, Instagram profile, Google listing, visible contact text and Maps link in `src.jsx`. Update the expected WhatsApp number in `check.mjs` too.
- **Academy videos** — The video under Student Success plays with sound on request. Keep the MP4 and its matching JPEG poster in `public/academy/`.
- **Reels** — Add a muted MP4 and matching JPEG still under `public/reels/`, named with the Instagram Reel ID. Update `clips` in `Media.jsx` and `lessons` in `covers.mjs`. Run `npm run covers`, then rebuild.

## Before publishing

- [ ] Keep the NIFTY 50 classroom screen and course charts identified as illustrations. They use static example data.
- [ ] Verify the manually entered rating, review count, quotations, address and WhatsApp destination with the academy.
- [ ] Confirm permission to publish the portraits, Reel excerpts, stills and branding. Review unused files in `public/` too. Vite copies that entire directory into the build.
- [ ] Confirm the intended repository licence. The package metadata currently lists ISC.

## Deployment

Run `npm ci` and `npm run build`, then publish **`dist/`** on a static host at the domain root. Keep `package-lock.json` in Git. The existing `.gitignore` excludes `node_modules/` and `dist/`.

For a GitHub Pages project URL such as `https://username.github.io/repository/`, configure Vite’s `base` for the repository path and update root-relative asset URLs in JSX to use `import.meta.env.BASE_URL`. Check the portraits and video previews at the deployed URL.
# It-Share-Market-Class
