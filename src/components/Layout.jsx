import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import '../styles/home.css'
import './Layout.css'

function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Al cambiar de página, volvemos arriba (sin animación).
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={`site${isHome ? ' site--home' : ''}`}>
      <div className="grain" aria-hidden="true" />

      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" className="site__main" tabIndex="-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
