import { useState } from 'react'
import { publicUrl } from '../lib/publicUrl'

const FALLBACK_IMAGE = publicUrl('/images/hero.jpg')

function PropertyImage({ src, ...props }) {
  const [failedSource, setFailedSource] = useState(null)
  const source =
    typeof src === 'string' && src.trim() ? publicUrl(src) : FALLBACK_IMAGE

  return (
    <img
      {...props}
      src={source === failedSource ? FALLBACK_IMAGE : source}
      onError={() => setFailedSource(source)}
    />
  )
}

export default PropertyImage
