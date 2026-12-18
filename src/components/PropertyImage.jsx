import { useState } from 'react'
import { localWebpSet } from '../lib/localImages'
import { publicUrl } from '../lib/publicUrl'

const FALLBACK_IMAGE = publicUrl('/images/hero.jpg')

function PropertyImage({ src, decoding = 'async', sizes = '100vw', ...props }) {
  const [failedSource, setFailedSource] = useState(null)
  const source =
    typeof src === 'string' && src.trim() ? publicUrl(src) : FALLBACK_IMAGE
  const resolved = source === failedSource ? FALLBACK_IMAGE : source
  const webp = localWebpSet(resolved)

  const image = (
    <img
      {...props}
      decoding={decoding}
      src={resolved}
      onError={() => setFailedSource(source)}
    />
  )

  if (!webp) return image

  return (
    <picture className="property-image">
      <source type="image/webp" srcSet={webp.srcSet} sizes={sizes} />
      {image}
    </picture>
  )
}

export default PropertyImage
