import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { siteConfig } from '../lib/siteConfig'
import WhatsAppLink from './WhatsAppLink'
import './Header.css'

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/contacto', label: 'Contacto' },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          className="site-header__brand"
          to="/"
          aria-label={`${siteConfig.name}, ir al inicio`}
          onClick={() => setIsOpen(false)}
        >
          <img
            className="site-header__mark"
            src="/favicon.svg"
            alt=""
            width="36"
            height="36"
          />
          <span className="site-header__name">{siteConfig.name}</span>
        </Link>

        <button
          className="site-header__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="menu-principal"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <nav
          id="menu-principal"
          className={`site-header__nav${isOpen ? ' is-open' : ''}`}
          aria-label="Navegación principal"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `site-header__link${isActive ? ' is-active' : ''}`
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}

          <WhatsAppLink
            className="btn btn--whatsapp site-header__cta"
            message="Hola, me gustaría recibir información sobre una propiedad."
          >
            WhatsApp
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
