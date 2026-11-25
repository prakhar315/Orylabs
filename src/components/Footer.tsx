import logo from '../assets/logo.jpeg'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" aria-label="OryLabs home">
            <img src={logo} alt="OryLabs" />
          </a>
          <p>Ideas into impact. Built together.</p>
        </div>

        <nav className="footer-group" aria-label="Studio links">
          <h2>Studio</h2>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#about">Our approach</a></li>
            <li><a href="#work">What we do</a></li>
            <li><a href="#contact">Start a project</a></li>
          </ul>
        </nav>

        <nav className="footer-group" aria-label="Services">
          <h2>Services</h2>
          <ul>
            <li><a href="#work">Brand strategy</a></li>
            <li><a href="#work">Visual identity</a></li>
            <li><a href="#work">Digital experiences</a></li>
            <li><a href="#work">Product development</a></li>
          </ul>
        </nav>

        <div className="footer-group">
          <h2>Get in touch</h2>
          <ul>
            <li><a href="mailto:hello@orylabs.com">hello@orylabs.com</a></li>
            <li>Independent digital studio</li>
            <li>Working worldwide</li>
            <li>Open for new projects</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} OryLabs</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  )
}

export default Footer
