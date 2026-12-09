import { useCallback, useEffect, useState } from 'react'

export const FAVORITE_SLUGS_KEY = 'inmobiliaria:favorite-slugs:v1'
export const SAVED_SEARCHES_KEY = 'inmobiliaria:saved-searches:v1'

const PREFERENCES_EVENT = 'inmobiliaria:preferences-change'
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const allowedSearchParams = new Set([
  'zona',
  'buscar',
  'operacion',
  'tipo',
  'dormitorios',
  'precioMin',
  'precioMax',
  'orden',
])

export function isFavoriteSlug(value) {
  return typeof value === 'string' && slugPattern.test(value)
}

export function isSavedSearch(value) {
  if (
    !value ||
    typeof value !== 'object' ||
    typeof value.label !== 'string' ||
    !value.label.trim() ||
    typeof value.query !== 'string'
  ) {
    return false
  }

  const params = new URLSearchParams(value.query)
  return [...params.keys()].every((key) => allowedSearchParams.has(key))
}

function readList(key, isValid) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return []

    const value = JSON.parse(raw)
    return Array.isArray(value) && value.every(isValid) ? value : null
  } catch {
    return null
  }
}

/** Lee y sincroniza colecciones locales sin reemplazar datos inválidos. */
export function useBrowserList(key, isValid) {
  const [items, setItems] = useState(() => readList(key, isValid))

  useEffect(() => {
    const sync = (event) => {
      if (event.type === 'storage' && event.key !== key && event.key !== null) return
      if (event.type === PREFERENCES_EVENT && event.detail?.key !== key) return
      setItems(readList(key, isValid))
    }

    window.addEventListener('storage', sync)
    window.addEventListener(PREFERENCES_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(PREFERENCES_EVENT, sync)
    }
  }, [isValid, key])

  const update = useCallback(
    (change) => {
      const current = readList(key, isValid)
      if (current === null) {
        setItems(null)
        return false
      }

      const next = change(current)
      try {
        window.localStorage.setItem(key, JSON.stringify(next))
        setItems(next)
        window.dispatchEvent(new CustomEvent(PREFERENCES_EVENT, { detail: { key } }))
        return true
      } catch {
        setItems(null)
        return false
      }
    },
    [isValid, key],
  )

  return { items: items ?? [], available: items !== null, update }
}
