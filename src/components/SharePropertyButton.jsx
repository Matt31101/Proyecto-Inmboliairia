import { useState } from 'react'
import { Share } from './Icons'
import './SharePropertyButton.css'

function SharePropertyButton({ slug, title }) {
  const [message, setMessage] = useState('')
  const [copyUrl, setCopyUrl] = useState('')

  async function copyLink(url) {
    try {
      await navigator.clipboard.writeText(url)
      setCopyUrl('')
      setMessage('Enlace copiado.')
    } catch {
      setCopyUrl(url)
      setMessage('No se pudo copiar. Seleccioná el enlace para copiarlo.')
    }
  }

  async function shareProperty() {
    const url = new URL(
      `${import.meta.env.BASE_URL}propiedades/${slug}`,
      window.location.origin,
    ).href
    setMessage('')
    setCopyUrl('')

    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        setMessage('Propiedad compartida.')
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }

    await copyLink(url)
  }

  return (
    <div className="share-property">
      <button className="btn btn--ghost" type="button" onClick={shareProperty}>
        <Share size={17} />
        Compartir propiedad
      </button>
      {message ? <p className="share-property__status" role="status">{message}</p> : null}
      {copyUrl ? (
        <input
          className="share-property__url"
          aria-label="Enlace de la propiedad para copiar"
          readOnly
          value={copyUrl}
          onFocus={(event) => event.currentTarget.select()}
        />
      ) : null}
    </div>
  )
}

export default SharePropertyButton
