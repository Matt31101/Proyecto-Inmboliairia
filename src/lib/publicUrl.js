/**
 * Convierte una ruta pública del proyecto ("/images/foto.jpg") en la ruta
 * real del sitio, respetando la subruta de despliegue (por ejemplo
 * GitHub Pages en /Proyecto-Inmboliairia/). Las URL externas no se tocan.
 */
export function publicUrl(path) {
  if (!path || typeof path !== 'string') return path
  const valor = path.trim()
  if (!valor) return valor
  if (/^(https?:)?\/\//i.test(valor)) return valor
  if (/^(data|blob|mailto|tel):/i.test(valor)) return valor

  const base = import.meta.env.BASE_URL || '/'
  if (base === '/') return valor
  return `${base.replace(/\/+$/, '')}/${valor.replace(/^\/+/, '')}`
}
