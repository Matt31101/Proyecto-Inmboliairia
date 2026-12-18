import { Link } from 'react-router-dom'
import FavoriteButton from '../FavoriteButton'
import PropertyImage from '../PropertyImage'
import { formatPrice } from '../../lib/format'
import { operationLabels, propertyTypeLabels } from '../../lib/propertyLabels'

function HomePropertyCard({ property }) {
  const {
    slug,
    title,
    operation,
    propertyType,
    price,
    currency,
    location,
    bedrooms,
    bathrooms,
    area,
    image,
  } = property

  const detailUrl = `/propiedades/${slug}`

  return (
    <article className="hcard">
      <div className="hcard__media">
        <Link className="hcard__media-link" to={detailUrl} aria-label={`Ver ${title}`}>
          <PropertyImage
            src={image}
            alt={`Fotografía de ${title}`}
            loading="lazy"
            width="1200"
            height="900"
          />
        </Link>
        <FavoriteButton slug={slug} title={title} className="hcard__favorite" />
      </div>

      <div className="hcard__body">
        <div className="hcard__row">
          <h3 className="hcard__title">
            <Link to={detailUrl}>{title}</Link>
          </h3>
          <p className="hcard__price">{formatPrice(price, operation, currency)}</p>
        </div>
        <p className="hcard__meta">
          {propertyTypeLabels[propertyType] ?? propertyType} ·{' '}
          {operationLabels[operation] ?? operation} · {location}
        </p>
        <p className="hcard__specs">
          {bedrooms} dorm. · {bathrooms} baños · {area} m²
        </p>
      </div>
    </article>
  )
}

export default HomePropertyCard
