import { Star } from './Icons'
import './FavoriteButton.css'
import {
  FAVORITE_SLUGS_KEY,
  isFavoriteSlug,
  useBrowserList,
} from '../lib/browserPreferences'

function FavoriteButton({ slug, title = 'esta propiedad', className = '' }) {
  const { items, available, update } = useBrowserList(
    FAVORITE_SLUGS_KEY,
    isFavoriteSlug,
  )
  const isSaved = items.includes(slug)

  function toggleFavorite() {
    update((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    )
  }

  return (
    <button
      className={`favorite-button${isSaved ? ' is-saved' : ''}${className ? ` ${className}` : ''}`}
      type="button"
      aria-pressed={isSaved}
      aria-label={
        available
          ? `${isSaved ? 'Quitar' : 'Guardar'} ${title} ${isSaved ? 'de' : 'en'} favoritos`
          : 'Los favoritos no están disponibles en este navegador'
      }
      title={available ? undefined : 'No se pudo acceder al almacenamiento local'}
      disabled={!available}
      onClick={toggleFavorite}
    >
      <Star size={18} />
      <span className="sr-only">{isSaved ? 'Guardada' : 'Guardar'}</span>
    </button>
  )
}

export default FavoriteButton
