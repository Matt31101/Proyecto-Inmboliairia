import { Link } from 'react-router-dom'
import FavoriteButton from '../FavoriteButton'
import PropertyImage from '../PropertyImage'
import GlareHover from '../reactbits/GlareHover'
import { formatPrice } from '../../lib/format'
import { operationLabels, propertyTypeLabels } from '../../lib/propertyLabels'

function HomePropertyCard({
  property,
  sizes = '(max-width: 760px) calc(100vw - 40px), (max-width: 1560px) 46vw, 720px',
}) {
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
          <GlareHover
            className="hcard__glare"
            width="100%"
            height="100%"
            borderRadius="0"
            borderColor="transparent"
            glareColor="#f5d6bc"
            glareOpacity={0.38}
            glareSize={38}
            softness={0.65}
            blendMode="soft-light"
            transitionDuration={950}
            variant="streak"
            rimGlint={false}
          >
            <PropertyImage
              src={image}
              alt={`Fotografía de ${title}`}
              loading="lazy"
              width="1200"
              height="900"
              sizes={sizes}
            />
          </GlareHover>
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
