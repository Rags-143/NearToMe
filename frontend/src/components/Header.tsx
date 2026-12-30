import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AccountNav } from './AccountNav'
import { Logo } from './Logo'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Services' },
  { to: '/list-service', label: 'List Your Service' },
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">
            {menuOpen ? 'Close menu' : 'Open menu'}
          </span>
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
        </button>

        <nav
          id="site-navigation"
          className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}
          aria-label="Primary"
        >
          <ul className="header__links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <AccountNav onNavigate={closeMenu} />
        </nav>
      </div>
    </header>
  )
}
