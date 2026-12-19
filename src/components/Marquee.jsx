const Row = ({ dir, outline }) => (
  <div className={`mq-row ${outline ? 'outline' : ''}`} data-dir={dir} aria-hidden="true">
    <div className="mq-track">
      {Array.from({ length: 8 }, (_, i) => <span key={i}>Some moments never really leave.<i /></span>)}
    </div>
  </div>
)
export default function Marquee() {
  return (
    <section className="marquee" aria-label="Some moments never really leave.">
      <Row dir="-1" />
      <Row dir="1" outline />
    </section>
  )
}
