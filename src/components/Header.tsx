
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import logo from '../assets/logo.png'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Home">
        <img src={logo} alt="Ory PathLabs" className="header-logo" />
      </NavLink>

      <div id="site-navigation" className={`header-menu${menuOpen ? ' is-open' : ''}`}>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/tests-packages" onClick={closeMenu}>Tests &amp; Packages</NavLink>
          <NavLink to="/our-journey" onClick={closeMenu}>Our Journey</NavLink>
        </nav>

        <NavLink className="header-cta" to="/contact" onClick={closeMenu}>
          Contact Us <ArrowUpRight size={16} aria-hidden="true" />
        </NavLink>
      </div>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
      </button>
    </header>
  )
}

export default Header

