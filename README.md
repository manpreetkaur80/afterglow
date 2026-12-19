<div align="center">

<img src="docs/banner.svg" alt="AFTERGLOW by Elias Nova. Some moments never really leave." width="100%" />

<br />

A cinematic, scroll-driven release campaign site for the single **AFTERGLOW** by **Elias Nova**.
Out 24 December 2026.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=090A0D)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=090A0D)
![CSS](https://img.shields.io/badge/Custom_CSS-no_Tailwind-809FC8?style=flat-square&labelColor=090A0D)
![Dependencies](https://img.shields.io/badge/runtime_deps-2-F4F0E9?style=flat-square&labelColor=090A0D)
![License](https://img.shields.io/badge/license-MIT-A4A6AD?style=flat-square&labelColor=090A0D)

</div>

---

## About

AFTERGLOW is an art-directed landing page for a fictional music release, built as a creative challenge for an AI film and music studio. It is not a template. It is a night-time experience made of memory, distant city lights and late-night drives, where every visual is generated in code and graded to one palette.

## Highlights

**Cinematic hero**
- Oversized serif title that spreads and fades as you scroll
- Layered night skyline with a silhouette at the window
- Rotating starfield with twinkling stars and circular star trails
- Film grain, staggered title entrance, and a glow that pulses with the music

**Scroll-driven motion**
- Word-by-word text reveal in the release story
- Pinned gallery, *Three rooms the song lives in*: your vertical scroll walks sideways through three living scenes (rain on glass, a night drive, a moonlit roof)
- Each room tilts toward your mouse and is lit by a soft torch beam
- Parallax images, reading-progress line, back-to-top button

**Glowing glitter cursor**
- Custom glowing arrow with a halo
- Twinkling four-point glitter trail, click bursts, idle shimmer
- Mouse devices only. Touch devices get a glitter burst on tap

**Real audio player**
- Play/pause, seek, volume, current time and duration
- Live waveform from the Web Audio API, click the waveform to seek
- Honest empty state: if the audio file is missing, the player disables itself and says why

**Built with care**
- Responsive layouts rebuilt for phone, tablet and desktop (tested down to 320px wide)
- Semantic HTML, skip link, visible focus states, keyboard-friendly menu
- `prefers-reduced-motion` respected: animations stop and the gallery stacks vertically
- No image assets to load: all visuals are procedural SVG

## Design system

| Role | Value |
| --- | --- |
| Background | `#090A0D` almost-black charcoal |
| Secondary background | `#101722` deep midnight blue |
| Primary text | `#F4F0E9` warm off-white |
| Secondary text | `#A4A6AD` muted grey |
| Accent | `#809FC8` muted electric blue |

Typography pairs **Instrument Serif** (display) with **Hanken Grotesk** (body and UI).

## Quick start

```bash
git clone https://github.com/YOUR_USERNAME/afterglow.git
cd afterglow
npm install
npm run dev
```

Open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Make it yours

**Release details and links**: edit `src/config.js`

```js
export const release = { title: 'AFTERGLOW', artist: 'ELIAS NOVA', date: '24 December 2026', /* ... */ }
export const audio = { src: 'audio/afterglow-sample.wav' }
export const streaming = [{ name: 'Spotify', url: 'https://open.spotify.com' } /* ... */]
```

**Your own track**: put an mp3, wav, ogg or m4a in `public/audio/` and point `audio.src` at it. The bundled `afterglow-sample.wav` is a generated placeholder.

**Real photography**: every visual comes from `src/components/Scene.jsx`. Swap a `<Scene />` for an `<img>` (WebP or AVIF, hero around 2400px wide, gallery around 1600px) and add `.scene img, .hero-bg img { width: 100%; height: 100%; object-fit: cover; }` to `styles.css`.

**Effect tuning**

| Effect | Where |
| --- | --- |
| Star rotation speed | `.starfield` animation duration in `styles.css` |
| Star count and pivot | `Skyline` in `Scene.jsx` |
| Glitter density and size | `Cursor.jsx` |
| Hero scroll behaviour | `ScrollFX.jsx` |
| Gallery scroll length | `VisualGallery.jsx` |

## Project structure

```
afterglow/
├── public/
│   └── audio/afterglow-sample.wav
├── docs/
│   └── banner.svg
└── src/
    ├── App.jsx
    ├── config.js            release details, audio and links
    ├── styles.css           design tokens and all styling
    ├── useReveal.js         scroll-reveal hook
    └── components/
        ├── Navbar.jsx        transparent-to-solid nav, animated mobile menu
        ├── Hero.jsx          cinematic hero, auto-fitting title
        ├── ReleaseStory.jsx  word-by-word scroll reveal
        ├── ListenPlayer.jsx  audio player, live waveform
        ├── VisualGallery.jsx pinned sideways gallery
        ├── Credits.jsx
        ├── Footer.jsx
        ├── BackToTop.jsx
        ├── Scene.jsx         procedural SVG scenes
        ├── Artwork.jsx       single artwork
        ├── ScrollFX.jsx      scroll-linked effects
        └── Cursor.jsx        glowing arrow and glitter canvas
```

## Deploy

`vite.config.js` uses a relative base, so the `dist/` folder works on any static host.

- **Vercel / Netlify / Cloudflare Pages**: build command `npm run build`, output directory `dist`
- **GitHub Pages**: upload `dist/` or publish it with a GitHub Actions workflow

## Credits

| | |
| --- | --- |
| Artist and production | Elias Nova |
| Visual direction | Studio Nocturne |
| Photography | Independent visual archive |

AFTERGLOW and Elias Nova are fictional. Created for a creative challenge.

## License

Released under the [MIT License](LICENSE). Replace this section if you choose a different license.

<div align="center">

*Until the next moment.*

</div>
