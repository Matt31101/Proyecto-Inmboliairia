// Imágenes locales con variantes WebP responsive en public/images
// (nombre-240.webp, nombre-480.webp, nombre-800.webp y nombre.webp original).
// Las URLs externas o imágenes nuevas sin variantes siguen usando el JPG.
const LOCAL_IMAGES = {
  apartamento: 1600,
  'atico-terraza': 1200,
  'casa-blanca': 1200,
  'casa-jardin': 1600,
  chalet: 1200,
  duplex: 1200,
  estudio: 1200,
  hero: 1600,
  loft: 1200,
  'piso-salon': 1200,
  'villa-piscina': 1600,
}

const VARIANT_WIDTHS = [240, 480, 800]

/**
 * Devuelve el srcSet WebP y la variante principal para una imagen local conocida.
 * Respeta la subruta de despliegue porque parte de la URL ya resuelta.
 */
export function localWebpSet(url) {
  if (!url || typeof url !== 'string' || /^(https?:)?\/\//i.test(url)) return null
  const match = /\/images\/([a-z0-9-]+)\.jpe?g$/i.exec(url)
  if (!match) return null
  const name = match[1].toLowerCase()
  const width = LOCAL_IMAGES[name]
  if (!width) return null
  const base = url.replace(/\.jpe?g$/i, '')
  const candidates = VARIANT_WIDTHS.filter((candidate) => candidate < width).map(
    (candidate) => `${base}-${candidate}.webp ${candidate}w`,
  )
  candidates.push(`${base}.webp ${width}w`)
  return {
    src: `${base}.webp`,
    srcSet: candidates.join(', '),
  }
}
