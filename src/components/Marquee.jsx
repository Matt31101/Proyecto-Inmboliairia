import './Marquee.css'

function Marquee({ items }) {
  if (!items?.length) return null

  return (
    <section className="marquee" aria-label="Zonas donde trabajamos">
      <div className="marquee__track">
        <ul className="marquee__group">
          {items.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <ul className="marquee__group" aria-hidden="true">
          {items.map((area) => (
            <li key={`${area}-copy`}>{area}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Marquee
