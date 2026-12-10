import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AdminGate from '../../components/admin/AdminGate'
import { useAuth } from '../../context/auth-context'
import { siteConfig } from '../../lib/siteConfig'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { publicUrl } from '../../lib/publicUrl'
import './LoginPage.css'

function LoginPage() {
  useDocumentTitle('Acceso administrador', {
    description: 'Acceso privado para administrar las publicaciones inmobiliarias.',
    noIndex: true,
  })
  const { status, error: authError, session, isAdmin, signIn, signOut } =
    useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const requestedPath = location.state?.from
  const destination =
    typeof requestedPath === 'string' && requestedPath.startsWith('/admin')
      ? requestedPath
      : '/admin/propiedades'

  if (status === 'loading') {
    return (
      <AdminGate
        variant="public"
        title="Comprobando sesiÃ³n"
        description="Estamos verificando si ya tienes una sesiÃ³n abierta."
        busy
      />
    )
  }

  if (status === 'disabled') {
    return (
      <AdminGate
        variant="public"
        title="Supabase no estÃ¡ configurado"
        description="Faltan las variables de entorno. Revisa .env.local y reinicia el servidor de desarrollo."
      >
        <Link className="btn btn--primary" to="/">
          Volver al sitio
        </Link>
      </AdminGate>
    )
  }

  if (status === 'error') {
    return (
      <AdminGate
        variant="public"
        title="No pudimos comprobar la sesiÃ³n"
        description={authError ?? 'Recarga la pÃ¡gina e intÃ©ntalo de nuevo.'}
      >
        <button
          className="btn btn--primary"
          type="button"
          onClick={() => window.location.reload()}
        >
          Recargar
        </button>
      </AdminGate>
    )
  }

  if (isAdmin) {
    return <Navigate to={destination} replace />
  }

  if (session) {
    return (
      <AdminGate
        variant="public"
        title="Esta cuenta no tiene permisos"
        description={`La sesiÃ³n estÃ¡ abierta como ${session.user.email}, pero esa cuenta no tiene el rol de administrador.`}
      >
        <button className="btn btn--primary" type="button" onClick={signOut}>
          Cerrar sesiÃ³n
        </button>
        <Link className="btn btn--ghost" to="/">
          Volver al sitio
        </Link>
      </AdminGate>
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    if (!email.trim() || !email.includes('@')) {
      setFormError('Escribe un correo electrÃ³nico vÃ¡lido.')
      return
    }

    if (password.length < 6) {
      setFormError('La contraseÃ±a debe tener al menos 6 caracteres.')
      return
    }

    setIsSubmitting(true)

    try {
      await signIn(email, password)
      navigate(destination, { replace: true })
    } catch (error) {
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="admin-login">
      <section className="admin-login__visual" aria-hidden="true">
        <img src={publicUrl('/images/hero.jpg')} alt="" width="1600" height="900" />
        <div className="admin-login__visual-content">
          <Link className="admin-login__brand" to="/">
            <img src={publicUrl('/favicon.svg')} alt="" width="34" height="34" />
            <span>{siteConfig.name}</span>
          </Link>

          <div className="admin-login__pitch">
            <p className="eyebrow eyebrow--light">Panel privado</p>
            <p className="admin-login__pitch-title">
              Tus propiedades, tus consultas y tu trabajo en un solo lugar.
            </p>
            <p className="admin-login__pitch-text">
              Publica, actualiza y retira propiedades sin depender de nadie.
            </p>
          </div>
        </div>
      </section>

      <section className="admin-login__panel">
        <div className="admin-login__form-wrap">
          <Link className="admin-login__back" to="/">
            <span aria-hidden="true">â†</span> Volver al sitio
          </Link>

          <Link className="admin-login__mobile-brand" to="/">
            <img src={publicUrl('/favicon.svg')} alt="" width="32" height="32" />
            <span>{siteConfig.name}</span>
          </Link>

          <p className="eyebrow">Acceso</p>
          <h1>Iniciar sesiÃ³n</h1>
          <p className="admin-login__lead">
            Introduce la cuenta de administrador para gestionar las propiedades.
          </p>

          <form className="admin-login__form" onSubmit={handleSubmit} noValidate>
            <div className="admin-login__field">
              <label htmlFor="admin-email">Correo electrÃ³nico</label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="admin@inmobiliaria.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="admin-login__field">
              <label htmlFor="admin-password">ContraseÃ±a</label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Tu contraseÃ±a"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {formError && (
              <p className="admin-login__error" role="alert">
                {formError}
              </p>
            )}

            <button
              className="btn btn--primary admin-login__submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Entrandoâ€¦' : 'Entrar al panel'}
            </button>
          </form>

          <p className="admin-login__help">
            Solo las cuentas con rol de administrador pueden acceder. Si no
            recuerdas tus datos, contacta con la persona que gestiona el
            proyecto en Supabase.
          </p>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
