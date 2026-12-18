import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import SiteBackground from './SiteBackground'
import ClickSpark from './reactbits/ClickSpark/ClickSpark'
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
      <SiteBackground />
      <div className="grain" aria-hidden="true" />

      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" className="site__main" tabIndex="-1">
        <ClickSpark
          sparkColor={['#b5653a', '#dfa878', '#8f4f2e']}
          sparkSize={10}
          sparkRadius={26}
          sparkCount={8}
          sparkWidth={1.6}
          duration={480}
          easing="ease-out"
          randomness={0.25}
          glow={0.25}
          shape="line"
          layer="front"
        >
          <Outlet />
        </ClickSpark>
      </main>

      <Footer />
    </div>
  )
}

export default Layout
