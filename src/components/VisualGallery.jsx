import { useEffect, useRef } from 'react'
import Scene from './Scene.jsx'

const rooms = [
  { v: 'rain', name: 'Rain', cap: 'Rain, 2:40 a.m. Every light in the city goes soft.' },
  { v: 'roof', name: 'The roof', cap: 'The roof, after everyone left.' },
  { v: 'far', name: 'The window', cap: 'From the window, the whole night is still moving.' },
]
// Section background drifts through these as you walk from room to room.
const stops = [[9, 10, 13], [11, 19, 34], [20, 26, 42], [9, 10, 13]]
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// One room: tilts toward the mouse and is lit by a soft torch beam.
function Room({ v, cap }) {
  const f = useRef(null)
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = f.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5, st = f.current.style
    st.setProperty('--mx', `${(x + 0.5) * 100}%`); st.setProperty('--my', `${(y + 0.5) * 100}%`)
    st.setProperty('--rx', `${x * 9}deg`); st.setProperty('--ry', `${-y * 9}deg`)
    st.setProperty('--px', `${-x * 28}px`); st.setProperty('--py', `${-y * 28}px`)
  }
  const leave = () => ['--rx', '--ry', '--px', '--py'].forEach((k) => f.current.style.removeProperty(k))
  return (
    <figure className="room">
      <div className="frame" ref={f} onPointerMove={move} onPointerLeave={leave}>
        <Scene variant={v} /><span className="torch" />
      </div>
      <figcaption>{cap}</figcaption>
    </figure>
  )
}

export default function VisualGallery() {
  const sec = useRef(null), track = useRef(null), nav = useRef(null), line = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const s = sec.current, t = track.current
    const els = [...t.querySelectorAll('.room')], items = [...nav.current.querySelectorAll('li')]
    let max = 0, queued = false

    const update = () => {
      queued = false
      const p = clamp(-s.getBoundingClientRect().top / (max || 1))
      t.style.transform = `translate3d(${-p * max}px,0,0)`
      line.current.style.transform = `scaleX(${p})`
      const f = p * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), k = f - i
      s.style.backgroundColor = `rgb(${stops[i].map((v, n) => Math.round(v + (stops[i + 1][n] - v) * k))})`
      let best = -1, bd = 9
      els.forEach((el, n) => {
        const b = el.getBoundingClientRect(), d = (b.left + b.width / 2 - innerWidth / 2) / innerWidth, a = Math.abs(d)
        el.style.setProperty('--sx', `${-d * 44}px`)
        el.style.transform = `scale(${1 - clamp(a) * 0.1})`
        el.style.opacity = 1 - clamp(a - 0.15) * 0.8
        if (a < bd) { bd = a; best = n }
      })
      els.forEach((el, n) => el.classList.toggle('live', n === best))
      items.forEach((li, n) => li.classList.toggle('on', n === best))
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
    const measure = () => {
      max = Math.max(0, t.scrollWidth - innerWidth)
      s.style.setProperty('--dist', `${max}px`); update()
    }
    measure()
    addEventListener('scroll', queue, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure)
    document.fonts?.ready.then(measure)
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', measure); removeEventListener('load', measure) }
  }, [])

  return (
    <section id="about" className="gallery" ref={sec}>
      <div className="gstick">
        <div className="gtrack" ref={track}>
          <div className="gintro">
            <h2>Three rooms the song lives in.</h2>
            <p>Keep scrolling. The night moves sideways, and each room lights up as you reach it.</p>
          </div>
          {rooms.map((r) => <Room key={r.v} {...r} />)}
        </div>
        <div className="gnav" ref={nav} aria-hidden="true">
          <ul>{rooms.map((r) => <li key={r.v}>{r.name}</li>)}</ul>
          <span className="gline"><i ref={line} /></span>
        </div>
      </div>
    </section>
  )
}
