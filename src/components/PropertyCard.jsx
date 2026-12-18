import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton'
import PropertyImage from './PropertyImage'
import { Area, ArrowUpRight, Bath, Bed, Pin } from './Icons'
import GlareHover from './reactbits/GlareHover'
import SpotlightCard from './reactbits/SpotlightCard'
import { formatPrice } from '../lib/format'
import { operationLabels, propertyStatusLabels } from '../lib/propertyLabels'
import './PropertyCard.css'

const statusClass = {
  disponible: 'is-available',
  reservada: 'is-reserved',
  vendida: 'is-sold',
  alquilada: 'is-sold',
}

function PropertyCard({ property, index = 0 }) {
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
    status = 'disponible',
  } = property

  const operationLabel = operationLabels[operation] ?? operationLabels.venta
  const statusLabel = propertyStatusLabels[status] ?? propertyStatusLabels.disponible

  return (
    <article className="pcard" style={{ '--i': index }}>
      <Link
        className="pcard__link"
        to={`/propiedades/${slug}`}
        aria-label={`Ver ${title}, ${location}`}
      >
        <SpotlightCard
          className="pcard__card"
          theme="light"
          spotlightColor="rgba(181, 101, 58, 0.7)"
          intensity={0.16}
          spotlightSize={300}
          borderGlow={0.45}
          proximity={70}
          smoothing={0.35}
          grain={0.05}
          style={{
            background: 'var(--surface)',
            '--spotlight-card-border': 'var(--line)',
            '--spotlight-card-shadow': 'none',
          }}
        >
          <GlareHover
            className="pcard__media"
            width="100%"
            height="auto"
            borderRadius="0"
            borderColor="transparent"
            glareColor="#f5d6bc"
            glareOpacity={0.38}
            glareSize={38}
            softness={0.65}
            blendMode="soft-light"
            transitionDuration={900}
            variant="streak"
            rimGlint={false}
          >
            <PropertyImage
              src={image}
              alt={`Fotografía de ${title}`}
              loading="lazy"
              width="800"
              height="600"
              sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 900px) 46vw, 400px"
            />
            <span className="pcard__op">{operationLabel}</span>
            <span className={`pcard__status ${statusClass[status] ?? ''}`}>
              <span className="pcard__dot" aria-hidden="true" />
              {statusLabel}
            </span>
          </GlareHover>

          <div className="pcard__body">
            <p className="pcard__area">
              <Pin size={14} />
              {location}
            </p>

            <h2 className="pcard__title">{title}</h2>

            <ul className="pcard__meta">
              <li>
                <Bed size={16} />
                {bedrooms} dorm.
              </li>
              <li>
                <Bath size={16} />
                {bathrooms} baños
              </li>
              <li>
                <Area size={16} />
                {area} m²
              </li>
            </ul>

            <div className="pcard__foot">
              <p className="pcard__price">{formatPrice(price, operation, currency)}</p>
              <span className="pcard__arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </Link>
      <FavoriteButton slug={slug} title={title} className="pcard__favorite" />
    </article>
  )
}

export default PropertyCard
