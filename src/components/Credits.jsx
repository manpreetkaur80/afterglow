import useReveal from '../useReveal.js'
const rows = [
  ['Artist', 'Elias Nova'], ['Produced by', 'Elias Nova'], ['Visual direction', 'Studio Nocturne'],
  ['Photography', 'Independent visual archive'], ['Release', '24 December 2026'],
]
export default function Credits() {
  const r = useReveal()
  return (
    <section id="credits" className="credits">
      <h2>Credits</h2>
      <dl className="reveal" ref={r}>
        {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
