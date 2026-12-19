import { useEffect } from 'react'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// One rAF loop drives every scroll-linked effect on the page.
export default function ScrollFX() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const $ = (s) => [...document.querySelectorAll(s)]
    const bar = document.querySelector('.progress')
    const hero = document.querySelector('.hero'), bg = document.querySelector('.hero-bg')
    const copy = document.querySelector('.hero-copy'), title = document.querySelector('.hero-title')
    const plx = $('.plx'), scrubs = $('[data-scrub]').map((el) => ({ el, w: [...el.querySelectorAll('.w')] }))
    let raf

    const frame = () => {
      const y = scrollY, vh = innerHeight
      bar.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - vh || 1))})`
      if (!reduced) {
        const p = clamp(y / hero.offsetHeight)
        bg.style.transform = `translate3d(0,${p * vh * 0.2}px,0) scale(${1 + p * 0.12})`
        copy.style.transform = `translate3d(0,${-p * vh * 0.1}px,0)`
        copy.style.opacity = clamp(1.25 - p * 1.4)
        title.style.gap = `${p * innerWidth * 0.05}px`
        plx.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect()
          if (r.bottom < -200 || r.top > vh + 200) return
          el.style.transform = `translate3d(0,${-(r.top + r.height / 2 - vh / 2) * el.dataset.speed}px,0)`
        })
        scrubs.forEach(({ el, w }) => {
          const r = el.getBoundingClientRect()
          if (r.bottom < 0 || r.top > vh) return
          const pos = clamp((vh * 0.88 - r.top) / (vh * 0.33 + r.height)) * (w.length + 6)
          w.forEach((s, i) => { s.style.opacity = 0.14 + 0.86 * clamp((pos - i) / 6) })
        })
      }
      raf = requestAnimationFrame(frame)
    }
    frame()
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div className="progress" aria-hidden="true" />
}
