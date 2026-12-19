import { useMemo } from 'react'

const rng = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

function city(r, { x0 = 0, x1 = 1600, base, minH, maxH, minW, maxW }) {
  const out = []
  let x = x0
  while (x < x1) {
    const w = minW + r() * (maxW - minW)
    const h = minH + r() * (maxH - minH)
    out.push({ x, w, h, y: base - h })
    x += w + r() * 6
  }
  return out
}

function lights(r, bs, density, palette) {
  const L = []
  bs.forEach((b) => {
    const n = Math.floor((b.w * b.h) / density)
    for (let i = 0; i < n; i++) {
      if (r() > 0.55) continue
      L.push({
        x: b.x + 4 + r() * (b.w - 8), y: b.y + 6 + r() * (b.h - 12),
        c: palette[Math.floor(r() * palette.length)], o: 0.25 + r() * 0.6,
      })
    }
  })
  return L
}

const WARM = ['#e8d9b0', '#e8d9b0', '#F4F0E9', '#809FC8']

function Skyline({ person }) {
  const d = useMemo(() => {
    const r = rng(7)
    const far = city(r, { base: 790, minH: 60, maxH: 250, minW: 22, maxW: 60 })
    const near = city(r, { base: 800, minH: 90, maxH: 330, minW: 40, maxW: 110 })
    // Starfield: stars scattered around a pivot, rotated slowly as one group.
    const q = rng(99), PX = 1000, PY = 200
    const pt = (rad, an) => [PX + rad * Math.cos(an), PY + rad * Math.sin(an)]
    const st = { a: '', b: '', c: '', t1: '', t2: '', trails: [] }
    for (let i = 0; i < 430; i++) {
      const [x, y] = pt(Math.sqrt(q()) * 1250, q() * 6.283), m = `M${x.toFixed(1)} ${y.toFixed(1)}h.01`, k = q()
      if (i % 7 === 0) st[i % 2 ? 't1' : 't2'] += m
      else if (k < 0.7) st.a += m
      else if (k < 0.93) st.b += m
      else st.c += m
    }
    for (let i = 0; i < 7; i++) {
      const rad = 300 + q() * 900, an = q() * 6.283, dl = 0.1 + q() * 0.12
      const [x0, y0] = pt(rad, an - dl), [x1, y1] = pt(rad, an)
      st.trails.push(`M${x0.toFixed(1)} ${y0.toFixed(1)}A${rad.toFixed(0)} ${rad.toFixed(0)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`)
      st.c += `M${x1.toFixed(1)} ${y1.toFixed(1)}h.01`
    }
    return { far, near, st, fl: lights(r, far, 700, WARM), nl: lights(r, near, 1500, WARM) }
  }, [])
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" role="img"
      aria-label={person ? 'A silhouette stands at a window above a night-time city' : 'A distant night-time city skyline'}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#090A0D" /><stop offset=".55" stopColor="#0d1320" /><stop offset="1" stopColor="#1c2b42" />
        </linearGradient>
        <radialGradient id="glow" cx="68%" cy="82%" r="55%">
          <stop offset="0" stopColor="#809FC8" stopOpacity=".5" /><stop offset="1" stopColor="#809FC8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#809FC8" stopOpacity="0" /><stop offset="1" stopColor="#809FC8" stopOpacity=".22" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="1.4" /></filter>
        <filter id="bloom"><feGaussianBlur stdDeviation="40" /></filter>
        <linearGradient id="vig" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#090A0D" stopOpacity=".85" /><stop offset=".4" stopColor="#090A0D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <rect width="1600" height="900" fill="url(#glow)" />
      <g className="starfield" aria-hidden="true" strokeLinecap="round" fill="none">
        <path d={d.st.a} stroke="#F4F0E9" strokeWidth="1.1" opacity=".55" />
        <path d={d.st.b} stroke="#cfe0f5" strokeWidth="1.8" opacity=".7" />
        <path d={d.st.c} stroke="#F4F0E9" strokeWidth="2.6" opacity=".9" />
        <path className="tw" d={d.st.t1} stroke="#F4F0E9" strokeWidth="2" style={{ animationDuration: '3.4s' }} />
        <path className="tw" d={d.st.t2} stroke="#cfe0f5" strokeWidth="2" style={{ animationDuration: '4.2s', animationDelay: '-1.7s' }} />
        {d.st.trails.map((t, i) => <path key={i} d={t} stroke="#9fb8d9" strokeWidth="1.2" opacity=".3" />)}
      </g>
      <g fill="#131c2c">{d.far.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} />)}</g>
      <g filter="url(#soft)">{d.fl.map((l, i) => <rect key={i} className={i % 4 === 0 ? 'tw' : undefined} style={{ animationDelay: `${-(i * 0.7) % 6}s`, animationDuration: `${2.5 + (i % 7) * 0.5}s` }} x={l.x} y={l.y} width="2" height="2.5" fill={l.c} opacity={l.o * 0.7} />)}</g>
      <rect y="600" width="1600" height="200" fill="url(#haze)" />
      <g fill="#0a0e17">{d.near.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} />)}</g>
      <g>{d.nl.map((l, i) => <rect key={i} className={i % 4 === 0 ? 'tw' : undefined} style={{ animationDelay: `${-(i * 0.7) % 6}s`, animationDuration: `${2.5 + (i % 7) * 0.5}s` }} x={l.x} y={l.y} width="3" height="3.5" fill={l.c} opacity={l.o} />)}</g>
      <g filter="url(#bloom)" opacity=".55"><circle cx="1090" cy="700" r="60" fill="#e8d9b0" /><circle cx="380" cy="720" r="40" fill="#809FC8" /></g>
      {person && (
        <>
          <rect y="780" width="1600" height="120" fill="#06070a" />
          <rect y="776" width="1600" height="4" fill="#809FC8" opacity=".18" />
          <g fill="#06070a">
            <circle cx="900" cy="565" r="36" />
            <path d="M826 900 C826 735 838 662 900 640 C962 662 974 735 974 900 Z" />
          </g>
          <path d="M936 575 C948 600 966 640 972 720" fill="none" stroke="#809FC8" strokeWidth="2" opacity=".35" />
          <rect width="1600" height="900" fill="url(#vig)" />
        </>
      )}
    </svg>
  )
}

function Rain() {
  const d = useMemo(() => {
    const r = rng(21), pal = ['#809FC8', '#e8d9b0', '#b86b66', '#F4F0E9', '#809FC8']
    return {
      b: Array.from({ length: 30 }, () => ({ x: r() * 800, y: 150 + r() * 700, r: 18 + r() * 60, c: pal[Math.floor(r() * 5)], o: 0.1 + r() * 0.3 })),
      s: Array.from({ length: 46 }, () => ({ x: r() * 800, y: r() * 900, l: 40 + r() * 140, o: 0.05 + r() * 0.15 })),
      p: Array.from({ length: 22 }, () => ({ x: r() * 800, y: r() * 1000, r: 2 + r() * 5 })),
    }
  }, [])
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rain on a window with blurred city lights behind it">
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b111c" /><stop offset="1" stopColor="#14213a" /></linearGradient>
        <filter id="rb"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <rect width="800" height="1000" fill="url(#rg)" />
      <g filter="url(#rb)">{d.b.map((b, i) => <circle key={i} className="bk" style={{ animationDelay: `${-i * 0.9}s`, animationDuration: `${6 + (i % 5)}s` }} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={b.o} />)}</g>
      <g stroke="#F4F0E9" strokeWidth="1.2" strokeLinecap="round">{d.s.map((s, i) => <line key={i} className="drop" style={{ animationDelay: `${-i * 0.43}s`, animationDuration: `${2.2 + (i % 6) * 0.5}s` }} x1={s.x} y1={s.y} x2={s.x - 6} y2={s.y + s.l} opacity={s.o} />)}</g>
      {d.p.map((p, i) => <g key={i}><circle cx={p.x} cy={p.y} r={p.r} fill="#0b111c" opacity=".5" /><circle cx={p.x - p.r * .3} cy={p.y - p.r * .3} r={p.r * .3} fill="#F4F0E9" opacity=".5" /></g>)}
    </svg>
  )
}

function Drive() {
  const d = useMemo(() => {
    const r = rng(5)
    const sky = city(r, { x0: 0, x1: 800, base: 520, minH: 20, maxH: 120, minW: 14, maxW: 40 })
    const streaks = Array.from({ length: 18 }, (_, i) => {
      const left = i % 2 === 0
      const dx = (left ? -1 : 1) * (0.15 + r() * 1.1)
      return { dx, t0: 0.02 + r() * 0.1, t1: 0.35 + r() * 0.65, c: left ? '#cfd8e8' : '#c0605f', w: 1 + r() * 5, o: 0.35 + r() * 0.5 }
    })
    return { sky, streaks, lt: lights(r, sky, 400, WARM) }
  }, [])
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Streaks of headlights and tail-lights on a night road">
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090A0D" /><stop offset=".52" stopColor="#1b2a44" /><stop offset=".521" stopColor="#07090d" /><stop offset="1" stopColor="#0b111c" /></linearGradient>
        <filter id="db"><feGaussianBlur stdDeviation="2.5" /></filter>
      </defs>
      <rect width="800" height="1000" fill="url(#dg)" />
      <g fill="#0d1423">{d.sky.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} />)}</g>
      <g>{d.lt.map((l, i) => <rect key={i} x={l.x} y={l.y} width="1.8" height="2" fill={l.c} opacity={l.o} />)}</g>
      <g filter="url(#db)" strokeLinecap="round">
        {d.streaks.map((s, i) => (
          <line key={i} x1={400 + s.dx * 380 * s.t0} y1={520 + 480 * s.t0} x2={400 + s.dx * 380 * s.t1 * 1.6} y2={520 + 480 * s.t1}
            className="st" style={{ animationDelay: `${-i * 0.3}s`, animationDuration: `${1 + (i % 5) * 0.35}s` }} stroke={s.c} strokeWidth={s.w} opacity={s.o} />
        ))}
      </g>
    </svg>
  )
}

function Roof() {
  const sky = useMemo(() => city(rng(13), { x0: 0, x1: 800, base: 1000, minH: 150, maxH: 420, minW: 40, maxW: 110 }), [])
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A pale moon above a dark rooftop skyline">
      <defs>
        <linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090A0D" /><stop offset="1" stopColor="#1a2740" /></linearGradient>
        <radialGradient id="mg"><stop offset="0" stopColor="#809FC8" stopOpacity=".45" /><stop offset="1" stopColor="#809FC8" stopOpacity="0" /></radialGradient>
        <filter id="ob"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect width="800" height="1000" fill="url(#og)" />
      <circle className="moon" cx="560" cy="300" r="330" fill="url(#mg)" />
      <circle className="moon" cx="560" cy="300" r="96" fill="#e9e4d8" opacity=".92" />
      <g filter="url(#ob)" fill="#809FC8" opacity=".18"><ellipse className="cl" cx="420" cy="360" rx="320" ry="14" /><ellipse className="cl" style={{ animationDelay: '-6s', animationDuration: '16s' }} cx="620" cy="440" rx="260" ry="10" /></g>
      <g fill="#070a10">{sky.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} />)}</g>
      <g stroke="#04050a" strokeWidth="5"><line x1="0" y1="860" x2="800" y2="860" />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 80} y1="860" x2={i * 80} y2="1000" />)}</g>
      <rect y="860" width="800" height="140" fill="#04050a" />
    </svg>
  )
}

export default function Scene({ variant = 'far', person = false, speed }) {
  const art = variant === 'rain' ? <Rain /> : variant === 'drive' ? <Drive /> : variant === 'roof' ? <Roof /> : <Skyline person={person} />
  return (
    <div className={`scene scene-${variant}`}>
      {speed ? <div className="plx" data-speed={speed}>{art}</div> : art}
    </div>
  )
}
