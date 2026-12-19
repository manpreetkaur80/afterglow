import Scene from './Scene.jsx'
import useReveal from '../useReveal.js'

// Words light up one by one as you scroll (driven by ScrollFX).
function Scrub({ text, as: Tag = 'p' }) {
  return (
    <Tag data-scrub aria-label={text}>
      {text.split(' ').map((w, i) => <span key={i} className="w" aria-hidden="true">{w} </span>)}
    </Tag>
  )
}

export default function ReleaseStory() {
  const b = useReveal()
  return (
    <section id="release" className="story">
      <div className="story-text">
        <Scrub as="h2" text="A feeling you can’t quite explain." />
        <div className="story-body">
          <Scrub text="AFTERGLOW began as a voice memo recorded at 3 a.m. in a parked car: a low synth pulse, a hum, and the sound of a city that had finally gone quiet." />
          <Scrub text="Elias Nova built the single around that stillness. Slow, wide chords sit under a heartbeat kick, and a half-remembered melody keeps returning, the way a face does when you are trying to forget it." />
          <Scrub text="It is a song for the last drive home, for the light that stays on your skin after the party ends, for the things you carry out of a room without meaning to." />
        </div>
      </div>
      <figure className="story-img reveal-img" ref={b}>
        <Scene variant="drive" speed={0.1} />
        <figcaption>Still from the AFTERGLOW visual archive, Studio Nocturne.</figcaption>
      </figure>
    </section>
  )
}
