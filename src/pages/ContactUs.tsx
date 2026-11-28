import { useEffect, useRef } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import contactIllustration from '../assets/contact.jpg'
import './ContactUs.css'

const address =
  'Bhawani Complex Shop No.17 Near BJP Office Civil line Road Akbarpur Ambedkar Nagar'
const directionsUrl = 'https://maps.app.goo.gl/kDH2ZmSHquPaw6aD7'
const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
const whatsappNumber = '919120369064'
const callNumbers = ['9120369064', '7233064378']
const whatsappMessage =
  'Hello Ory Path Labs, I would like to know more about your diagnostic services. Could you please assist me?'
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

function WhatsAppIcon() {
  return (
    <svg
      className="whatsapp-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.51 0 .18 5.33.18 11.9c0 2.1.55 4.15 1.59 5.96L.1 24l6.28-1.65a11.84 11.8 0 0 0 5.69 1.45h.01c6.57 0 11.9-5.34 11.9-11.91 0-3.18-1.24-6.17-3.46-8.41Zm-8.44 18.3h-.01a9.84 9.84 0 0 1-5.02-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.82 9.82 0 0 1-1.51-5.27c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.82 9.82 0 0 1 2.89 7c0 5.45-4.43 9.88-9.88 9.88Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.08 2.89 1.23 3.09.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ContactUs() {
  const contentRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.location.hash !== '#contact-location') return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('contact-location')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const revealElements = contentRef.current?.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!revealElements?.length) return

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app-page contact-page">
      <Header />
      <main className="contact-content" ref={contentRef}>
        <section className="contact-hero contact-reveal" data-reveal>
          <div className="contact-hero-copy">
            <p className="contact-eyebrow">Contact Ory Path Labs</p>
            <h1>We&apos;re Here for Your Health.</h1>
            <p className="contact-intro">
              Have questions about our diagnostic services? Our team is here to guide you.
            </p>
          </div>
          <div className="contact-illustration">
            <img
              src={contactIllustration}
              alt="Laboratory professionals working together on diagnostic testing"
            />
          </div>
        </section>

        <section
          id="contact-location"
          className="contact-details contact-reveal"
          data-reveal
        >
          <div className="contact-information">
            <h2>Get in Touch</h2>
            <p className="contact-section-intro">We&apos;re always happy to assist you.</p>

            <ul className="contact-methods">
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <h3>Our Address</h3>
                  <address>{address}</address>
                </div>
              </li>
              <li className="whatsapp-method">
                <WhatsAppIcon />
                <div>
                  <h3>WhatsApp</h3>
                  <a
                    className="whatsapp-link"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message OryLabs on WhatsApp at 9120369064"
                  >
                    9120369064
                  </a>
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <h3>Call Us</h3>
                  <div className="call-numbers">
                    {callNumbers.map((number) => (
                      <a
                        key={number}
                        href={`tel:${number}`}
                        aria-label={`Call OryLabs at ${number}`}
                      >
                        {number}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <a href="mailto:orypathlabspvtltd@gmail.com">
                    orypathlabspvtltd@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-location">
            <h2>Find Us</h2>
            <div className="contact-map">
              <iframe
                title="Map showing Ory Path Labs in Akbarpur, Ambedkar Nagar"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              className="contact-directions"
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get Directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-experience contact-reveal" data-reveal>
          <p className="contact-eyebrow">Care Backed by Experience</p>
          <h2>A Commitment to Better Diagnostics.</h2>
          <p>
            With years of experience in the diagnostic industry and connections with medical
            professionals, we remain committed to reliable diagnostic support and patient care.
          </p>
          <p className="contact-tagline">Every Sample. Every Step. Connected by Care.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default ContactUs
