import { useEffect, useState } from 'react'
const links = [
  ['THE RELEASE', '#release'], ['ABOUT', '#about'], ['CREDITS', '#credits'], ['LISTEN', '#listen'],
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])
  return (
    <header className={`nav ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <a className="wordmark" href="#top" onClick={() => setOpen(false)}>AFTERGLOW</a>
      <nav aria-label="Primary" className="nav-links">
        {links.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
      </nav>
      <button className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div id="mobile-menu" className="menu" aria-hidden={!open} inert={!open ? '' : undefined}>
        {links.map(([t, h], i) => (
          <a key={h} href={h} style={{ '--i': i }} onClick={() => setOpen(false)}>{t[0] + t.slice(1).toLowerCase()}</a>
        ))}
        <p>Elias Nova<br />Out 24 December 2026</p>
      </div>
    </header>
  )
}
