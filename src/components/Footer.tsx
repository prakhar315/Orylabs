import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" aria-label="Ory Path Labs home">
            <img src={logo} alt="Ory Path Labs" />
          </Link>
          <p>
            <span>Every Sample. Every Step.</span>
            <span>Connected by Care.</span>
          </p>
        </div>

        <div className="footer-details">
          <section className="footer-section" aria-labelledby="footer-location">
            <h2 id="footer-location">Location</h2>
            <div className="footer-detail">
              <MapPin size={17} aria-hidden="true" />
              <address>
                Bhawani Complex Shop No.17 Near BJP Office Civil line Road
                Akbarpur Ambedkar Nagar
              </address>
            </div>
            <a
              className="footer-directions"
              href="https://maps.app.goo.gl/kDH2ZmSHquPaw6aD7"
              target="_blank"
              rel="noreferrer"
            >
              Get Directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>

          <section className="footer-section" aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact</h2>
            <ul className="footer-contact-list">
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:9120369064">9120369064</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:orypathlabspvtltd@gmail.com">
                  orypathlabspvtltd@gmail.com
                </a>
              </li>
            </ul>
          </section>

          <nav className="footer-section" aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul className="footer-quick-links">
              <li><Link to="/tests-packages#individual-tests-title">Individual Tests</Link></li>
              <li><Link to="/tests-packages#health-packages">Health Packages</Link></li>
              <li><Link to="/tests-packages#premium-membership">Premium Membership</Link></li>
            </ul>
          </nav>

          <nav className="footer-section" aria-labelledby="footer-links">
            <h2 id="footer-links">Quick Links</h2>
            <ul className="footer-quick-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/tests-packages">Tests &amp; Packages</Link></li>
              <li><Link to="/#our-locations">Our Locations</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 Ory Path Labs. All rights reserved.</span>
      </div>
      <nav className="mobile-action-bar" aria-label="Quick actions">
        <a href="tel:9120369064">
          <Phone size={17} aria-hidden="true" />
          Call
        </a>
        <Link to="/#our-locations">
          <MapPin size={17} aria-hidden="true" />
          Find a Lab
        </Link>
      </nav>
    </footer>
  )
}

export default Footer
