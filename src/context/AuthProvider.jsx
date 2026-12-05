import { useEffect, useState } from 'react'
import { AuthContext } from './auth-context'
import { supabase } from '../lib/supabaseClient'

/**
 * Guarda la sesión del administrador y la comparte con toda la aplicación.
 *
 * El rol se lee de app_metadata, un dato que solo puede modificar el panel
 * de Supabase. No usamos user_metadata porque el propio usuario podría
 * cambiarlo desde el navegador.
 */
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => ({
    status: supabase ? 'loading' : 'disabled',
    session: null,
    error: null,
  }))

  useEffect(() => {
    if (!supabase) return undefined

    let cancelled = false

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (cancelled) return

        if (error) {
          setAuth({
            status: 'error',
            session: null,
            error: 'No pudimos comprobar tu sesión. Recarga la página.',
          })
          return
        }

        setAuth({ status: 'ready', session: data.session ?? null, error: null })
      })
      .catch(() => {
        if (cancelled) return
        setAuth({
          status: 'error',
          session: null,
          error: 'No pudimos comprobar tu sesión. Recarga la página.',
        })
      })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setAuth({ status: 'ready', session: session ?? null, error: null })
      },
    )

    return () => {
      cancelled = true
      listener.subscription.unsubscribe()
    }
  }, [])

  async function signIn(email, password) {
    if (!supabase) {
      throw new Error(
        'Supabase no está configurado. Revisa las variables de .env.local.',
      )
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      const message = error.message.toLowerCase()

      if (message.includes('invalid login credentials')) {
        throw new Error('Correo o contraseña incorrectos.')
      }

      if (message.includes('email not confirmed')) {
        throw new Error(
          'El correo de esta cuenta todavía no está confirmado. Confírmalo desde Supabase.',
        )
      }

      if (message.includes('too many requests')) {
        throw new Error(
          'Demasiados intentos seguidos. Espera unos minutos e inténtalo de nuevo.',
        )
      }

      throw new Error('No pudimos iniciar sesión. Inténtalo de nuevo.')
    }

    if (data.user?.app_metadata?.role !== 'admin') {
      await supabase.auth.signOut()
      throw new Error('Esta cuenta no tiene permisos de administrador.')
    }

    setAuth({ status: 'ready', session: data.session, error: null })
    return data.user
  }

  async function signOut() {
    if (!supabase) return
    await supabase.auth.signOut()
    setAuth({ status: 'ready', session: null, error: null })
  }

  const user = auth.session?.user ?? null
  const isAdmin = user?.app_metadata?.role === 'admin'

  return (
    <AuthContext.Provider
      value={{
        status: auth.status,
        error: auth.error,
        session: auth.session,
        user,
        isAdmin,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
