import { release, streaming, social } from '../config.js'
export default function Footer() {
  return (
    <footer className="footer">
      <p className="foot-mark" aria-hidden="true">AFTERGLOW</p>
      <div className="foot-cols">
        <div><p className="foot-h">Artist</p><p>{release.artist[0] + release.artist.slice(1).toLowerCase().replace(/(^| )\w/g, (m) => m.toUpperCase())}</p></div>
        <div><p className="foot-h">Stream</p><ul>{streaming.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul></div>
        <div><p className="foot-h">Follow</p><ul>{social.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul></div>
      </div>
      <div className="foot-base">
        <p>© 2026 Elias Nova. A fictional release by Studio Nocturne.</p>
        <p className="close">Until the next moment.</p>
      </div>
    </footer>
  )
}
