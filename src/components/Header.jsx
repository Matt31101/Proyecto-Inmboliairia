import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import StarBorder from './reactbits/StarBorder'
import { siteConfig } from '../lib/siteConfig'
import './Header.css'

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/contacto', label: 'Contacto' },
]

const ctaProps = {
  theme: 'light',
  color: '#b5653a',
  trailColor: '#40251a',
  backgroundColor: '#f7f3ee',
  textColor: '#40251a',
  borderColor: 'rgba(64, 37, 26, 0.26)',
  radius: 999,
  thickness: 1,
  duration: 6,
  trailLength: 0.25,
  glow: 0.3,
  hover: 'lap',
}

function MenuIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [tone, setTone] = useState('dark')
  const [menuState, setMenuState] = useState({ open: false, pathname })
  const isOpen = menuState.open && menuState.pathname === pathname

  // Un solo listener de scroll con rAF: en la portada el encabezado es fijo
  // y adapta su tono según la sección que queda debajo; en el resto siempre
  // es sólido, así que no necesita trabajo extra.
  useEffect(() => {
    if (!isHome) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const nextScrolled = window.scrollY > 12
      setScrolled((current) => (current === nextScrolled ? current : nextScrolled))
      const probe = 44
      let next = 'dark'
      document.querySelectorAll('[data-header-tone]').forEach((node) => {
        const rect = node.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          next = node.dataset.headerTone || 'dark'
        }
      })
      setTone((current) => (current === next ? current : next))
    }

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    const timer = window.setTimeout(update, 350)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.clearTimeout(timer)
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [isHome, pathname])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuState({ open: false, pathname })
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, pathname])

  const closeMenu = () => setMenuState({ open: false, pathname })
  const toggleMenu = () =>
    setMenuState((prev) => ({
      open: !(prev.open && prev.pathname === pathname),
      pathname,
    }))

  const headerClass = [
    'site-header',
    isHome ? 'site-header--home' : 'site-header--page',
    isHome ? `site-header--tone-${tone}` : 'site-header--tone-light',
    isOpen ? 'site-header--open' : '',
    scrolled || isOpen || !isHome ? 'site-header--solid' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <Link
          className="brand"
          to="/"
          aria-label={`${siteConfig.name}, ir al inicio`}
          onClick={closeMenu}
        >
          {siteConfig.name}
          <span className="brand__dot" aria-hidden="true" />
        </Link>

        <nav className="site-header__links" aria-label="Navegación principal">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="site-header__nav-link"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <StarBorder as={Link} to="/propietarios" className="site-header__cta" {...ctaProps}>
            Ofrecer propiedad
          </StarBorder>
          <button
            type="button"
            className="site-header__burger"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={toggleMenu}
          >
            <MenuIcon open={isOpen} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`site-header__mobile${isOpen ? ' is-open' : ''}`}
        hidden={!isOpen}
      >
        <nav aria-label="Navegación móvil">
          {navItems.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="site-header__nav-link"
              onClick={closeMenu}
              style={{ '--i': index }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__mobile-foot">
          <StarBorder
            as={Link}
            to="/propietarios"
            className="site-header__cta"
            onClick={closeMenu}
            {...ctaProps}
          >
            Ofrecer propiedad
          </StarBorder>
          <a className="site-header__mail" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
