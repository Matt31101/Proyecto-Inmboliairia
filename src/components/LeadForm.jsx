import { useId, useState } from 'react'
import { Check } from './Icons'
import StarBorder from './reactbits/StarBorder'
import { createInquiry } from '../lib/inquiriesApi'
import { validateInquiry } from '../lib/inquiryValidation'
import './LeadForm.css'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

/**
 * Formulario de consulta reutilizable.
 * Lo usan la portada y la página de contacto, y guarda la consulta
 * en Supabase mediante createInquiry.
 */
function LeadForm({
  propertyId = null,
  defaultMessage = '',
  title = 'Dejanos tus datos',
  submitLabel = 'Enviar consulta',
  compact = false,
  legal = 'Al enviar aceptás que te contactemos por teléfono, correo o WhatsApp. No compartimos tus datos con terceros.',
}) {
  const uid = useId().replace(/:/g, '')
  const [values, setValues] = useState({
    ...initialValues,
    message: defaultMessage,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [submitError, setSubmitError] = useState('')
  const [sentTo, setSentTo] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const next = validateInquiry(values)
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('submitting')
    setSubmitError('')

    try {
      await createInquiry({
        propertyId,
        name: values.name,
        email: values.email,
        phone: values.phone,
        message: values.message,
      })
      setSentTo(values.name.trim())
      setValues({ ...initialValues, message: defaultMessage })
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'No pudimos enviar tu consulta. Intentá de nuevo.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="lead-form__success" role="status">
        <span className="lead-form__success-icon" aria-hidden="true">
          <Check size={18} />
        </span>
        <h3>Gracias, {sentTo}.</h3>
        <p>
          Recibimos tu consulta. Te escribimos dentro de las próximas 24 horas
          hábiles al contacto que dejaste.
        </p>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setStatus('idle')
            setSentTo('')
          }}
        >
          Hacer otra consulta
        </button>
      </div>
    )
  }

  const isSubmitting = status === 'submitting'

  return (
    <form
      className={`lead-form${compact ? ' lead-form--compact' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {title ? (
        <div className="lead-form__head">
          <h3>{title}</h3>
          <p>
            Campos con <span aria-hidden="true">*</span> obligatorios.
          </p>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor={`${uid}-name`}>Nombre *</label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          required
        />
        {errors.name ? (
          <p className="field__error" id={`${uid}-name-error`}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-email`}>Correo electrónico *</label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="nombre@correo.com"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${uid}-email-error` : undefined}
          required
        />
        {errors.email ? (
          <p className="field__error" id={`${uid}-email-error`}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-phone`}>Teléfono (opcional)</label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+598 99 000 000"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
        />
        {errors.phone ? (
          <p className="field__error" id={`${uid}-phone-error`}>
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-message`}>Mensaje *</label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={compact ? 3 : 4}
          maxLength={2000}
          placeholder="Zona, presupuesto, cantidad de ambientes…"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          required
        />
        {errors.message ? (
          <p className="field__error" id={`${uid}-message-error`}>
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === 'error' && submitError ? (
        <p className="lead-form__alert" role="alert">
          {submitError}
        </p>
      ) : null}

      <StarBorder
        as="button"
        type="submit"
        className="lead-form__submit"
        disabled={isSubmitting}
        theme="dark"
        color="#e6b78f"
        trailColor="#b5653a"
        backgroundColor="#40251a"
        textColor="#f1ece6"
        borderColor="rgba(241, 236, 230, 0.22)"
        radius={999}
        thickness={1}
        duration={6}
        trailLength={0.26}
        glow={0.35}
        hover="lap"
      >
        {isSubmitting ? 'Enviando…' : submitLabel}
      </StarBorder>

      <p className="lead-form__legal">{legal}</p>
    </form>
  )
}

export default LeadForm
