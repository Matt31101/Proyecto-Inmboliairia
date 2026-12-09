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
  const [menuState, setMenuState] = useState({ open: false, pathname })
  const isOpen = menuState.open && menuState.pathname === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (!isOpen) return () => {
      document.body.style.overflow = ''
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuState({ open: false, pathname })
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, pathname])

  const closeMenu = () => setMenuState({ open: false, pathname })
  const toggleMenu = () =>
    setMenuState((prev) => ({
      open: !(prev.open && prev.pathname === pathname),
      pathname,
    }))
  return (
    <header className={`site-header${scrolled || isOpen ? ' site-header--solid' : ''}`}>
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
          <a className="site-header__mail" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <StarBorder
            as={Link}
            className="site-header__cta"
            to="/propietarios"
            color="#c6ddcb"
            trailColor="#a9c7b4"
            backgroundColor="rgba(18, 24, 20, 0.75)"
            textColor="#f1eee7"
            borderColor="rgba(241, 238, 231, 0.22)"
            radius={999}
            thickness={1}
            duration={7}
            trailLength={0.22}
            glow={0.45}
            hover="lap"
          >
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
            className="site-header__cta"
            to="/propietarios"
            onClick={closeMenu}
            color="#c6ddcb"
            trailColor="#a9c7b4"
            backgroundColor="rgba(18, 24, 20, 0.75)"
            textColor="#f1eee7"
            borderColor="rgba(241, 238, 231, 0.22)"
            radius={999}
            thickness={1}
            duration={7}
            trailLength={0.22}
            glow={0.45}
            hover="lap"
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
