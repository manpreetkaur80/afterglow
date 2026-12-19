# AFTERGLOW

A cinematic release campaign site for **AFTERGLOW**, a fictional single by **Elias Nova** (out 24 December 2026). Built as a creative piece for an AI film and music studio: an art-directed night-time experience, not a template.

## Features
- Full-screen hero: layered night skyline, a silhouette at the window, film grain, staggered title entrance.
- Release story, visual story gallery and credits in an editorial layout with scroll reveals.
- Working audio player: play/pause, seek, current time and duration, volume. If the audio file is missing, the player disables itself and says why.
- Configurable streaming and social links.
- Transparent-to-solid navigation, animated full-screen mobile menu, back-to-top button.
- Responsive layouts rebuilt for mobile, keyboard focus styles, skip link, `prefers-reduced-motion` support.

## Technologies
React 18, Vite 5, plain JavaScript, custom CSS (no Tailwind, no UI libraries). Fonts: Instrument Serif and Hanken Grotesk via Google Fonts.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production
```bash
npm run build      # output in dist/
npm run preview    # serve the build locally
```
`dist/` uses relative paths, so it can be hosted from any folder or static host.

## Replace the audio
Put your file in `public/audio/` (mp3, wav, ogg or m4a) and update `audio.src` in `src/config.js`, e.g. `audio/afterglow.mp3`. The included `afterglow-sample.wav` is a short ambient sketch generated for this project, so replace it with your own track.

## Replace the images
The site ships with no photographs. Every visual is procedural SVG in `src/components/Scene.jsx`, graded to one palette so they feel like a set. To use real photography:
1. Add graded images to `public/images/` (hero 2400px wide, gallery 1600px, WebP or AVIF recommended).
2. In `Hero.jsx`, `ReleaseStory.jsx` and `VisualGallery.jsx`, replace `<Scene ... />` with `<img src={import.meta.env.BASE_URL + 'images/your-file.webp'} alt="..." loading="lazy" />`. CSS already sizes `.scene` containers; add `.scene img, .hero-bg img {width:100%;height:100%;object-fit:cover}`. Keep `loading="eager"` for the hero.
3. Replace the artwork in `Artwork.jsx` the same way.

## Edit links and copy
Streaming links, social links, release name and date live in `src/config.js`.

## Structure
```
src/
  App.jsx  config.js  useReveal.js  styles.css
  components/ Navbar Hero ReleaseStory ListenPlayer VisualGallery Credits Footer BackToTop Scene Artwork
public/audio/afterglow-sample.wav
```

## Motion notes
- Gallery scenes animate only while their room is in focus; hover a frame for tilt, parallax and a torch beam.
- The waveform under the title reads the audio live (Web Audio analyser) and click-to-seeks; the hero glow pulses with the bass while playing.
"# afterglow" 
