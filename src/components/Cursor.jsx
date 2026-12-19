import { useEffect, useRef, useState } from 'react'

const COLORS = ['#F4F0E9', '#ffffff', '#9fb8d9', '#809FC8', '#e8d9b0']
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',')

// Pre-rendered glow + four-point star, drawn thousands of times cheaply.
function sprite(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  gr.addColorStop(0, `rgba(${rgb(color)},.9)`); gr.addColorStop(.25, `rgba(${rgb(color)},.25)`); gr.addColorStop(1, `rgba(${rgb(color)},0)`)
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
  g.fillStyle = color; g.beginPath(); g.moveTo(32, 5)
  g.quadraticCurveTo(32, 32, 59, 32); g.quadraticCurveTo(32, 32, 32, 59)
  g.quadraticCurveTo(32, 32, 5, 32); g.quadraticCurveTo(32, 32, 32, 5); g.fill()
  return c
}

export default function Cursor() {
  const cv = useRef(null), arrow = useRef(null), halo = useRef(null)
  const [fine] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)
  const [off] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (off) return
    const canvas = cv.current, ctx = canvas.getContext('2d')
    const sprites = COLORS.map(sprite), P = []
    let dpr = 1, w = 0, h = 0, mx = -100, my = -100, hx = -100, hy = -100, lx = null, ly = null, hot = false, idle = 0, raf, prev = performance.now()
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; canvas.width = w * dpr; canvas.height = h * dpr }
    const emit = (x, y, n, burst) => {
      for (let i = 0; i < n && P.length < 450; i++) {
        const a = Math.random() * 6.283, v = burst ? 1.5 + Math.random() * 4.5 : Math.random() * 0.9
        P.push({ x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 8, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (burst ? 1 : 0),
          t: 0, max: (0.7 + Math.random() * 0.9) * (burst ? 1.3 : 1), s: 8 + Math.random() * (burst ? 22 : 16),
          c: sprites[Math.floor(Math.random() * sprites.length)], ph: Math.random() * 6.28, f: 8 + Math.random() * 14, r: Math.random() * 3, vr: (Math.random() - .5) * 0.12 })
      }
    }
    const move = (e) => {
      if (e.pointerType === 'touch') return
      mx = e.clientX; my = e.clientY; idle = 0
      if (arrow.current) { arrow.current.style.transform = `translate3d(${mx}px,${my}px,0)`; arrow.current.style.opacity = 1; halo.current.style.opacity = 1 }
      hot = !!e.target.closest?.('a,button,input,label,[role=button]')
      arrow.current?.classList.toggle('hot', hot)
      if (lx !== null) {
        const d = Math.hypot(mx - lx, my - ly), n = Math.min(7, Math.floor(d / 6) + (hot ? 1 : 0))
        for (let i = 0; i < n; i++) { const k = i / n; emit(lx + (mx - lx) * k, ly + (my - ly) * k, 1, false) }
      }
      lx = mx; ly = my
    }
    const down = (e) => emit(e.clientX, e.clientY, 28, true)
    const leave = () => { if (arrow.current) { arrow.current.style.opacity = 0; halo.current.style.opacity = 0 } lx = null }
    const frame = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now
      hx += (mx - hx) * 0.12; hy += (my - hy) * 0.12
      if (halo.current) halo.current.style.transform = `translate3d(${hx}px,${hy}px,0)`
      idle += dt; if (idle < 2.5 && Math.random() < 0.1) emit(mx + 4, my + 6, 1, false)
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalCompositeOperation = 'lighter'
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.t += dt
        if (p.t >= p.max) { P.splice(i, 1); continue }
        const k = p.t / p.max
        p.vy += 0.03; p.vx *= 0.985; p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.r += p.vr
        ctx.globalAlpha = (1 - k) * (0.4 + 0.6 * Math.abs(Math.sin(p.ph + p.t * p.f)))
        const s = p.s * (1 - k * 0.4), cs = Math.cos(p.r) * dpr, sn = Math.sin(p.r) * dpr
        ctx.setTransform(cs, sn, -sn, cs, p.x * dpr, p.y * dpr)
        ctx.drawImage(p.c, -s / 2, -s / 2, s, s)
      }
      raf = requestAnimationFrame(frame)
    }
    size(); raf = requestAnimationFrame(frame)
    if (fine) document.documentElement.classList.add('has-cursor')
    addEventListener('resize', size); addEventListener('pointermove', move); addEventListener('pointerdown', down)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor')
      removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', down)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [off, fine])

  if (off) return null
  return (
    <>
      <canvas ref={cv} className="glitter" aria-hidden="true" />
      {fine && (
        <>
          <div ref={halo} className="halo" aria-hidden="true" />
          <div ref={arrow} className="cursor" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28"><path d="M3.5 2.3v17.2l4.6-4.2 3.2 7.2 2.8-1.2-3.2-7 6.2-.2z" fill="#F4F0E9" stroke="#809FC8" strokeWidth="1" strokeLinejoin="round" /></svg>
          </div>
        </>
      )}
    </>
  )
}
