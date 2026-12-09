import { useEffect } from 'react'
import { siteConfig } from './siteConfig'

function updateMeta(selector, attributes) {
  const meta = document.head.querySelector(selector) ?? document.head.appendChild(
    document.createElement('meta'),
  )

  Object.entries(attributes).forEach(([name, value]) => {
    meta.setAttribute(name, value)
  })
}

/** Actualiza el título y los metadatos de la ruta activa en el cliente. */
export function useDocumentTitle(
  title,
  { description = siteConfig.description, noIndex = false } = {},
) {
  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${siteConfig.name}`
      : `${siteConfig.name} | Compra y alquiler de propiedades`
    const metaDescription = (description || siteConfig.description)
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 160)

    document.title = pageTitle
    updateMeta('meta[name="description"]', {
      name: 'description',
      content: metaDescription,
    })
    updateMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    })
    updateMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: pageTitle,
    })
    updateMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: metaDescription,
    })
    updateMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website',
    })
    updateMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: siteConfig.name,
    })
    updateMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: 'es_UY',
    })
  }, [description, noIndex, title])
}
