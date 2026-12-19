import { useEffect, useRef, useState } from 'react'
import Artwork from './Artwork.jsx'
import useReveal from '../useReveal.js'
import { audio, release, streaming } from '../config.js'

const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')

export default function ListenPlayer() {
  const el = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | missing
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [vol, setVol] = useState(0.8)
  const rev = useReveal()
  const cv = useRef(null), ac = useRef(null), an = useRef(null), live = useRef({})
  live.current = { t, dur, playing, state }

  const wire = () => {
    if (ac.current) { ac.current.resume?.(); return }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      const c = new AC(), a = c.createAnalyser(); a.fftSize = 128; a.smoothingTimeConstant = 0.8
      const node = c.createMediaElementSource(el.current); node.connect(a); a.connect(c.destination)
      ac.current = c; an.current = a
    } catch { /* playback still works without the visualiser */ }
  }
  const seekWave = (e) => {
    const { dur: d, state: s } = live.current
    if (s !== 'ready' || !d) return
    const r = e.currentTarget.getBoundingClientRect()
    el.current.currentTime = ((e.clientX - r.left) / r.width) * d
  }

  // Live waveform, and a "pulse" value the hero glow listens to.
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d'), N = 56, lv = new Array(N).fill(0)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, pulse = 0
    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2), W = c.clientWidth, H = c.clientHeight
      if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr) }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H)
      const { t: ct, dur: d, playing: pl, state: st } = live.current
      const data = new Uint8Array(an.current ? an.current.frequencyBinCount : 0)
      if (pl && an.current) an.current.getByteFrequencyData(data)
      const prog = d ? ct / d : 0, bw = W / N
      let low = 0
      for (let i = 0; i < N; i++) {
        const target = st !== 'ready' ? 0.03 : pl && data.length ? data[1 + Math.floor((i / N) * 36)] / 255 : 0.1 + 0.08 * Math.sin(i * 0.55) * Math.cos(i * 0.21)
        lv[i] += (target - lv[i]) * 0.3
        const h = Math.max(2, lv[i] * H), played = i / N <= prog
        g.fillStyle = played ? '#F4F0E9' : 'rgba(128,159,200,.55)'
        g.shadowColor = '#809FC8'; g.shadowBlur = played && pl ? 8 : 0
        g.fillRect(i * bw + bw * 0.2, (H - h) / 2, bw * 0.6, h)
      }
      for (let i = 0; i < 6; i++) low += lv[i]
      pulse += ((pl ? low / 6 : 0) - pulse) * 0.15
      if (!reduced) document.documentElement.style.setProperty('--pulse', pulse.toFixed(3))
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); document.documentElement.style.removeProperty('--pulse') }
  }, [])
  const src = import.meta.env.BASE_URL + audio.src

  useEffect(() => { if (el.current) el.current.volume = vol }, [vol])

  const toggle = async () => {
    const a = el.current
    if (!a || state !== 'ready') return
    wire()
    try { a.paused ? await a.play() : a.pause() } catch { setPlaying(false) }
  }

  return (
    <section id="listen" className="listen">
      <div className="listen-grid reveal" ref={rev}>
        <div className="art"><Artwork /></div>
        <div className="player">
          <h2>Listen</h2>
          <p className="track">{release.title} <span>{release.artist}</span></p>
          <audio ref={el} src={src} preload="metadata"
            onLoadedMetadata={(e) => { setDur(e.target.duration); setState('ready') }}
            onError={() => setState('missing')}
            onTimeUpdate={(e) => setT(e.target.currentTime)}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); setT(0) }} />
          <canvas ref={cv} className="wave" aria-hidden="true" onPointerDown={seekWave} />
          <div className="controls">
            <button className="play" onClick={toggle} disabled={state !== 'ready'} aria-label={playing ? 'Pause' : 'Play'}>
              {playing
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
                : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
            </button>
            <div className="seek">
              <input type="range" min="0" max={dur || 0} step="0.1" value={t} disabled={state !== 'ready'} aria-label="Seek"
                style={{ '--p': `${dur ? (t / dur) * 100 : 0}%` }}
                onChange={(e) => { el.current.currentTime = +e.target.value; setT(+e.target.value) }} />
              <div className="times"><span>{fmt(t)}</span><span>{fmt(dur)}</span></div>
            </div>
          </div>
          <label className="vol">
            <span>Volume</span>
            <input type="range" min="0" max="1" step="0.01" value={vol} aria-label="Volume"
              style={{ '--p': `${vol * 100}%` }} onChange={(e) => setVol(+e.target.value)} />
          </label>
          <p className="status" role="status">
            {state === 'missing'
              ? <>No audio file found at <code>public/{audio.src}</code>. Add a file there or change the path in <code>src/config.js</code>.</>
              : state === 'loading' ? 'Loading preview…' : audio.note}
          </p>
          <ul className="streams">
            {streaming.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer"><span>{s.name}</span><span className="go">Stream</span></a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
