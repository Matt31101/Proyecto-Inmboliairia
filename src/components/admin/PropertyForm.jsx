import { useState } from 'react'
import PropertyImage from '../PropertyImage'
import { Link } from 'react-router-dom'
import { getImageUploadErrorMessage, uploadPropertyImage } from '../../lib/adminPropertiesApi'
import {
  operationOptions,
  propertyStatusOptions,
  propertyTypeOptions,
} from '../../lib/propertyLabels'
import { siteConfig } from '../../lib/siteConfig'
import { generateSlug } from '../../lib/slug'
import './PropertyForm.css'

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function buildInitialValues(property) {
  return {
    title: property?.title ?? '',
    slug: property?.slug ?? '',
    operation: property?.operation ?? 'venta',
    propertyType: property?.propertyType ?? 'casa',
    price: property ? String(property.price) : '',
    location: property?.location ?? '',
    city: property?.city ?? 'Montevideo',
    bedrooms: property ? String(property.bedrooms) : '0',
    bathrooms: property ? String(property.bathrooms) : '0',
    area: property ? String(property.area) : '',
    description: property?.description ?? '',
    amenities: property?.amenities?.join(', ') ?? '',
    status: property?.status ?? 'disponible',
    featured: Boolean(property?.featured),
    images: Array.isArray(property?.images) ? [...property.images] : [],
  }
}

function validateValues(values) {
  const errors = {}
  const price = Number(values.price)
  const bedrooms = Number(values.bedrooms)
  const bathrooms = Number(values.bathrooms)
  const area = Number(values.area)

  if (values.title.trim().length < 3 || values.title.trim().length > 160) {
    errors.title = 'El título debe tener entre 3 y 160 caracteres.'
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug.trim())) {
    errors.slug =
      'Usa solo minúsculas, números y guiones. Ejemplo: casa-con-jardin.'
  }

  if (!operationOptions.some((option) => option.value === values.operation)) {
    errors.operation = 'Elige una operación válida.'
  }

  if (
    !propertyTypeOptions.some((option) => option.value === values.propertyType)
  ) {
    errors.propertyType = 'Elige un tipo de propiedad válido.'
  }

  if (values.price === '' || !Number.isFinite(price) || price < 0) {
    errors.price = 'Escribe un precio válido en pesos uruguayos.'
  }

  if (values.location.trim().length < 2) {
    errors.location = 'Indica el barrio o la zona.'
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Indica la ciudad.'
  }

  if (
    values.bedrooms === '' ||
    !Number.isInteger(bedrooms) ||
    bedrooms < 0 ||
    bedrooms > 50
  ) {
    errors.bedrooms = 'Indica un número de dormitorios entre 0 y 50.'
  }

  if (
    values.bathrooms === '' ||
    !Number.isInteger(bathrooms) ||
    bathrooms < 0 ||
    bathrooms > 50
  ) {
    errors.bathrooms = 'Indica un número de baños entre 0 y 50.'
  }

  if (values.area === '' || !Number.isFinite(area) || area <= 0) {
    errors.area = 'Indica una superficie mayor que 0 m².'
  }

  if (values.description.length > 4000) {
    errors.description = 'La descripción no puede superar los 4000 caracteres.'
  }

  if (!propertyStatusOptions.some((option) => option.value === values.status)) {
    errors.status = 'Elige un estado válido.'
  }

  if (values.images.length === 0) {
    errors.images = 'Añade al menos una fotografía.'
  }

  return errors
}

function buildPayload(values) {
  return {
    title: values.title.trim(),
    slug: values.slug.trim(),
    description: values.description.trim(),
    operation: values.operation,
    property_type: values.propertyType,
    price: Number(values.price),
    currency: siteConfig.currency,
    location: values.location.trim(),
    city: values.city.trim(),
    bedrooms: Number(values.bedrooms),
    bathrooms: Number(values.bathrooms),
    area: Number(values.area),
    images: values.images,
    amenities: values.amenities
      .split(',')
      .map((amenity) => amenity.trim())
      .filter(Boolean),
    status: values.status,
    featured: values.featured,
  }
}

function AdminField({ id, label, error, hint, full = false, children }) {
  return (
    <div className={`admin-field${full ? ' admin-field--full' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <p className="admin-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="admin-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function PropertyForm({
  mode = 'create',
  initialProperty = null,
  onSubmit,
  isSubmitting = false,
  submitError = '',
}) {
  const [values, setValues] = useState(() => buildInitialValues(initialProperty))
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [slugEdited, setSlugEdited] = useState(Boolean(initialProperty?.slug))
  const [imageUrl, setImageUrl] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const isEdit = mode === 'edit'

  function clearError(name) {
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function handleChange(event) {
    const { name, type, checked, value } = event.target

    setValues((current) => {
      const next = {
        ...current,
        [name]: type === 'checkbox' ? checked : value,
      }

      if (name === 'title' && !slugEdited) {
        next.slug = generateSlug(value)
      }

      if (name === 'slug') {
        next.slug = generateSlug(value)
      }

      return next
    })

    if (name === 'slug') {
      setSlugEdited(true)
    }

    clearError(name)

    if (name === 'title' && !slugEdited) {
      clearError('slug')
    }
  }

  function regenerateSlug() {
    setValues((current) => ({ ...current, slug: generateSlug(current.title) }))
    setSlugEdited(true)
    clearError('slug')
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''

    if (files.length === 0) return

    const invalidFile = files.find(
      (file) =>
        !ACCEPTED_IMAGE_TYPES.includes(file.type) ||
        file.size > MAX_IMAGE_BYTES,
    )

    if (invalidFile) {
      setUploadError(
        'Cada fotografía debe ser JPG, PNG o WebP y pesar como máximo 5 MB.',
      )
      return
    }

    setUploadError('')
    setIsUploading(true)

    try {
      const uploadedUrls = []

      for (const file of files) {
        uploadedUrls.push(await uploadPropertyImage(file))
      }

      setValues((current) => ({
        ...current,
        images: [...current.images, ...uploadedUrls],
      }))
      clearError('images')
    } catch (error) {
      setUploadError(getImageUploadErrorMessage(error))
    } finally {
      setIsUploading(false)
    }
  }

  function addImageUrl() {
    const url = imageUrl.trim()

    if (!url) {
      setUploadError('Escribe la dirección de una imagen.')
      return
    }

    try {
      const parsed = new URL(url, window.location.origin)

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        throw new Error('Protocolo no permitido')
      }
    } catch {
      setUploadError('La dirección debe empezar por https:// o por /.')
      return
    }

    if (values.images.includes(url)) {
      setUploadError('Esa imagen ya está en la lista.')
      return
    }

    setValues((current) => ({
      ...current,
      images: [...current.images, url],
    }))
    setImageUrl('')
    setUploadError('')
    clearError('images')
  }

  function removeImage(index) {
    setValues((current) => ({
      ...current,
      images: current.images.filter((_, imageIndex) => imageIndex !== index),
    }))
  }

  function makeMainImage(index) {
    setValues((current) => {
      if (index === 0) return current
      const images = [...current.images]
      const [selected] = images.splice(index, 1)
      return { ...current, images: [selected, ...images] }
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateValues(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setFormError('Revisa los campos marcados antes de guardar.')
      return
    }

    setErrors({})
    setFormError('')
    onSubmit(buildPayload(values))
  }

  return (
    <form
      className="property-form"
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      noValidate
    >
      {(formError || submitError) && (
        <p className="form-alert form-alert--error" role="alert">
          {formError || submitError}
        </p>
      )}

      <section className="form-section">
        <div className="form-section__header">
          <h2>Datos principales</h2>
          <p>El título, el precio y la operación que verá el público.</p>
        </div>

        <div className="form-grid">
          <AdminField
            id="property-title"
            label="Título"
            error={errors.title}
            full
          >
            <input
              id="property-title"
              name="title"
              type="text"
              maxLength="160"
              value={values.title}
              onChange={handleChange}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'property-title-error' : undefined}
              placeholder="Casa moderna con jardín en Carrasco"
            />
          </AdminField>

          <AdminField
            id="property-slug"
            label="Dirección web (slug)"
            error={errors.slug}
            hint="Se genera desde el título. No debe repetirse."
            full
          >
            <div className="admin-field__row">
              <input
                id="property-slug"
                name="slug"
                type="text"
                value={values.slug}
                onChange={handleChange}
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={`property-slug-hint${
                  errors.slug ? ' property-slug-error' : ''
                }`}
                placeholder="casa-moderna-con-jardin"
              />
              <button
                className="btn btn--ghost admin-field__inline-button"
                type="button"
                onClick={regenerateSlug}
                disabled={!values.title.trim()}
              >
                Generar
              </button>
            </div>
          </AdminField>

          <AdminField
            id="property-operation"
            label="Operación"
            error={errors.operation}
          >
            <select
              id="property-operation"
              name="operation"
              value={values.operation}
              onChange={handleChange}
            >
              {operationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </AdminField>

          <AdminField
            id="property-type"
            label="Tipo de propiedad"
            error={errors.propertyType}
          >
            <select
              id="property-type"
              name="propertyType"
              value={values.propertyType}
              onChange={handleChange}
            >
              {propertyTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </AdminField>

          <AdminField
            id="property-price"
            label={`Precio (${siteConfig.currency})`}
            error={errors.price}
            hint="Escribe solo el número, sin puntos ni símbolos."
          >
            <input
              id="property-price"
              name="price"
              type="number"
              inputMode="numeric"
              min="0"
              step="1000"
              value={values.price}
              onChange={handleChange}
              aria-invalid={Boolean(errors.price)}
              aria-describedby={`property-price-hint${
                errors.price ? ' property-price-error' : ''
              }`}
              placeholder="19500000"
            />
          </AdminField>

          <AdminField
            id="property-status"
            label="Estado de publicación"
            error={errors.status}
            hint="Solo las propiedades disponibles aparecen en el sitio."
          >
            <select
              id="property-status"
              name="status"
              value={values.status}
              onChange={handleChange}
              aria-describedby="property-status-hint"
            >
              {propertyStatusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </AdminField>

          <label className="admin-check admin-field--full">
            <input
              name="featured"
              type="checkbox"
              checked={values.featured}
              onChange={handleChange}
            />
            <span>
              <strong>Destacar en la portada</strong>
              <small>
                Se mostrará en la selección de propiedades destacadas del inicio.
              </small>
            </span>
          </label>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section__header">
          <h2>Ubicación y características</h2>
          <p>Datos concretos para que el visitante pueda comparar.</p>
        </div>

        <div className="form-grid">
          <AdminField
            id="property-location"
            label="Barrio o zona"
            error={errors.location}
          >
            <input
              id="property-location"
              name="location"
              type="text"
              value={values.location}
              onChange={handleChange}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={
                errors.location ? 'property-location-error' : undefined
              }
              placeholder="Carrasco, Montevideo"
            />
          </AdminField>

          <AdminField id="property-city" label="Ciudad" error={errors.city}>
            <input
              id="property-city"
              name="city"
              type="text"
              list="admin-ciudades"
              value={values.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'property-city-error' : undefined}
              placeholder="Montevideo"
            />
            <datalist id="admin-ciudades">
              <option value="Montevideo" />
              <option value="Maldonado" />
              <option value="Canelones" />
            </datalist>
          </AdminField>

          <AdminField
            id="property-bedrooms"
            label="Dormitorios"
            error={errors.bedrooms}
          >
            <input
              id="property-bedrooms"
              name="bedrooms"
              type="number"
              inputMode="numeric"
              min="0"
              max="50"
              step="1"
              value={values.bedrooms}
              onChange={handleChange}
              aria-invalid={Boolean(errors.bedrooms)}
              aria-describedby={
                errors.bedrooms ? 'property-bedrooms-error' : undefined
              }
            />
          </AdminField>

          <AdminField
            id="property-bathrooms"
            label="Baños"
            error={errors.bathrooms}
          >
            <input
              id="property-bathrooms"
              name="bathrooms"
              type="number"
              inputMode="numeric"
              min="0"
              max="50"
              step="1"
              value={values.bathrooms}
              onChange={handleChange}
              aria-invalid={Boolean(errors.bathrooms)}
              aria-describedby={
                errors.bathrooms ? 'property-bathrooms-error' : undefined
              }
            />
          </AdminField>

          <AdminField
            id="property-area"
            label="Superficie (m²)"
            error={errors.area}
          >
            <input
              id="property-area"
              name="area"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={values.area}
              onChange={handleChange}
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? 'property-area-error' : undefined}
              placeholder="220"
            />
          </AdminField>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section__header">
          <h2>Descripción y comodidades</h2>
          <p>Texto claro, sin promesas que no se puedan cumplir.</p>
        </div>

        <div className="form-grid">
          <AdminField
            id="property-description"
            label="Descripción"
            error={errors.description}
            hint={`${values.description.length} / 4000 caracteres`}
            full
          >
            <textarea
              id="property-description"
              name="description"
              rows="7"
              maxLength="4000"
              value={values.description}
              onChange={handleChange}
              aria-invalid={Boolean(errors.description)}
              aria-describedby="property-description-hint"
              placeholder="Describe los ambientes, el estado y lo que hace especial a la propiedad."
            />
          </AdminField>

          <AdminField
            id="property-amenities"
            label="Comodidades"
            hint="Sepáralas con comas: Piscina, Jardín, Garaje."
            full
          >
            <input
              id="property-amenities"
              name="amenities"
              type="text"
              value={values.amenities}
              onChange={handleChange}
              aria-describedby="property-amenities-hint"
              placeholder="Piscina, Jardín, Terraza, Garaje"
            />
          </AdminField>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section__header">
          <h2>Fotografías</h2>
          <p>
            La primera imagen será la principal. Formatos JPG, PNG o WebP de
            hasta 5 MB.
          </p>
        </div>

        <div className="image-uploader">
          <label
            className={`image-uploader__drop${
              isUploading ? ' is-busy' : ''
            }`}
            htmlFor="property-images"
          >
            <span className="image-uploader__title">
              {isUploading ? 'Subiendo fotografías…' : 'Subir fotografías'}
            </span>
            <span className="image-uploader__hint">
              Puedes seleccionar varias a la vez.
            </span>
            <input
              id="property-images"
              className="image-uploader__input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleFiles}
              disabled={isUploading || isSubmitting}
            />
          </label>

          <div className="image-uploader__url">
            <label htmlFor="property-image-url">O añade una imagen por URL</label>
            <div className="image-uploader__url-row">
              <input
                id="property-image-url"
                type="url"
                value={imageUrl}
                onChange={(event) => setImageUrl(event.target.value)}
                placeholder="https://… o /images/foto.jpg"
              />
              <button
                className="btn btn--ghost"
                type="button"
                onClick={addImageUrl}
                disabled={isUploading || isSubmitting}
              >
                Añadir
              </button>
            </div>
          </div>

          {uploadError && (
            <p className="form-alert form-alert--error" role="alert">
              {uploadError}
            </p>
          )}

          {errors.images && (
            <p className="admin-field__error" role="alert">
              {errors.images}
            </p>
          )}

          {values.images.length > 0 ? (
            <ul className="image-list">
              {values.images.map((image, index) => (
                <li className="image-list__item" key={`${image}-${index}`}>
                  <PropertyImage
                    src={image}
                    alt={`Fotografía ${index + 1} de la propiedad`}
                    sizes="140px"
                    loading="lazy"
                  />

                  {index === 0 && (
                    <span className="image-list__main">Principal</span>
                  )}

                  <div className="image-list__actions">
                    {index !== 0 && (
                      <button
                        type="button"
                        onClick={() => makeMainImage(index)}
                        disabled={isSubmitting}
                      >
                        Hacer principal
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      disabled={isSubmitting}
                    >
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="image-list__empty">
              Todavía no hay fotografías. Añade al menos una para publicar.
            </p>
          )}
        </div>
      </section>

      <div className="property-form__actions">
        <Link className="btn btn--ghost" to="/admin/propiedades">
          Cancelar
        </Link>
        <button
          className="btn btn--primary"
          type="submit"
          disabled={isSubmitting || isUploading}
        >
          {isSubmitting
            ? 'Guardando…'
            : isEdit
              ? 'Guardar cambios'
              : 'Publicar propiedad'}
        </button>
      </div>
    </form>
  )
}

export default PropertyForm
