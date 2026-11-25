
import { ArrowUpRight } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      {/* Logo */}
      <a className="wordmark" href="#home" aria-label="Home">
        <img src={logo} alt="Logo" className="header-logo" />
      </a>

      {/* Navigation */}
      <nav className="main-nav" aria-label="Main navigation">
        <a href="">1</a>
        <a href="">2</a>
        <a href="">3</a>
        <a href="">4</a>
        <a href="">5</a>
      </nav>

      {/* CTA */}
      <a className="header-cta" href="#contact">
        Let's talk <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </header>
  )
}

export default Header

