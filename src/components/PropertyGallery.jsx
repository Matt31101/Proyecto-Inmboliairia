import { useState } from 'react'
import PropertyImage from './PropertyImage'
import './PropertyGallery.css'

/**
 * Galería con una fotografía principal y miniaturas.
 * Al pulsar una miniatura cambia la imagen grande.
 */
function PropertyGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const safeIndex = Math.min(activeIndex, images.length - 1)
  const activeImage = images[safeIndex]

  return (
    <div className="gallery">
      <figure className="gallery__main">
        <PropertyImage
          src={activeImage}
          alt={`Fotografía ${safeIndex + 1} de ${title}`}
          width="1200"
          height="800"
          fetchPriority="high"
          decoding="auto"
        />
        <figcaption className="gallery__count" aria-live="polite">
          {safeIndex + 1} / {images.length}
        </figcaption>
      </figure>

      {images.length > 1 && (
        <div
          className="gallery__thumbs"
          role="group"
          aria-label={`Galería de ${title}`}
        >
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              className={`gallery__thumb${index === safeIndex ? ' is-active' : ''}`}
              type="button"
              aria-label={`Ver fotografía ${index + 1} de ${images.length}`}
              aria-pressed={index === safeIndex}
              onClick={() => setActiveIndex(index)}
            >
              <PropertyImage
                src={image}
                alt=""
                width="160"
                height="107"
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default PropertyGallery
