import Scene from './Scene.jsx'
import { release } from '../config.js'
export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg"><Scene variant="far" person /></div>
      <div className="hero-copy">
        <p className="hero-label rise" style={{ '--d': '.2s' }}>New single, out {release.date}</p>
        <h1 className="hero-title" aria-label={release.title}>
          {release.title.split('').map((c, i) => <span key={i} className="rise ch" style={{ '--d': `${0.35 + i * 0.05}s` }} aria-hidden="true">{c}</span>)}
        </h1>
        <div className="hero-row">
          <div>
            <p className="hero-artist rise" style={{ '--d': '.9s' }}>{release.artist}</p>
            <p className="hero-tag rise" style={{ '--d': '1s' }}>“{release.tagline}”</p>
          </div>
          <a className="btn rise" style={{ '--d': '1.15s' }} href="#listen">LISTEN NOW</a>
        </div>
      </div>
    </section>
  )
}
