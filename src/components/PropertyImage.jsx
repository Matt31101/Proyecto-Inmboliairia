import { useState } from 'react'

const FALLBACK_IMAGE = '/images/hero.jpg'

function PropertyImage({ src, ...props }) {
  const [failedSource, setFailedSource] = useState(null)
  const source = typeof src === 'string' && src.trim() ? src : FALLBACK_IMAGE

  return (
    <img
      {...props}
      src={source === failedSource ? FALLBACK_IMAGE : source}
      onError={() => setFailedSource(source)}
    />
  )
}

export default PropertyImage
