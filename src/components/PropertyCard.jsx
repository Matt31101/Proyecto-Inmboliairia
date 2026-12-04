import { Link } from 'react-router-dom'
import { formatPrice } from '../lib/format'
import { operationLabels } from '../lib/propertyLabels'
import './PropertyCard.css'

function PropertyCard({ property }) {
  const {
    slug,
    title,
    operation,
    price,
    currency,
    location,
    bedrooms,
    bathrooms,
    area,
    image,
  } = property

  const operationLabel = operationLabels[operation] ?? operationLabels.venta

  return (
    <article className="property-card">
      <Link
        className="property-card__media"
        to={`/propiedades/${slug}`}
        aria-label={`Ver ${title}`}
      >
        <img
          src={image}
          alt={`Fotografía de ${title}`}
          width="800"
          height="533"
          loading="lazy"
          decoding="async"
        />
        <span className="property-card__tag">{operationLabel}</span>
      </Link>

      <div className="property-card__body">
        <p className="property-card__price">
          {formatPrice(price, operation, currency)}
        </p>

        <h3 className="property-card__title">
          <Link to={`/propiedades/${slug}`}>{title}</Link>
        </h3>

        <p className="property-card__location">{location}</p>

        <ul className="property-card__features">
          <li>{bedrooms} dorm.</li>
          <li>{bathrooms} baños</li>
          <li>{area} m²</li>
        </ul>
      </div>
    </article>
  )
}

export default PropertyCard
