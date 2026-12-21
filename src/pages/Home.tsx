import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Minus,
  Pause,
  Play,
  Plus,
  Stethoscope,
  UsersRound,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import heroBanner from '../assets/membership-hero-optimized.jpg'
import purposeBanner from '../assets/our-purpose-optimized.jpg'
import Footer from '../components/Footer'
import Header from '../components/Header'
import LocationDirectory from '../components/LocationDirectory'
import './Home.css'

const trustStatistics = [
  { value: 18, label: 'Years of Experience' },
  { value: 10000, label: 'Tests Completed' },
  { value: 2000, label: 'Satisfied Patients' },
]

const wellnessPackagePreviews = [
  {
    id: 'wellness-basic',
    name: 'Wellness Basic',
    price: '₹999',
    listedTests: 8,
    description: 'Key blood, kidney, liver, thyroid and urine screening.',
  },
  {
    id: 'wellness-standard',
    name: 'Wellness Standard',
    price: '₹1,399',
    listedTests: 8,
    description: 'Essential screening with added metabolic and iron profiles.',
  },
  {
    id: 'wellness-advance',
    name: 'Wellness Advance',
    price: '₹1,799',
    listedTests: 11,
    description: 'Expanded screening with nutritional and metabolic additions.',
  },
  {
    id: 'wellness-premium',
    name: 'Wellness Premium',
    price: '₹2,199',
    listedTests: 11,
    description: 'Extended screening with Vitamin B12 and Vitamin D.',
  },
]

const frequentlyAskedQuestions = [
  {
    question: 'What is included in the Ory Path Labs Premium Membership?',
    answer:
      "It includes 30–50% discounts on diagnostic services and special discounts on doctor's consultation fees.",
  },
  {
    question: 'Can I add my family members or friends to my membership?',
    answer:
      'Yes. You can add up to five additional family members or friends, and they can enjoy membership benefits too.',
  },
  {
    question: 'How do I choose the right health package?',
    answer:
      'Explore Wellness Basic, Wellness Standard, Wellness Advance and Wellness Premium to compare their screening scope and listed tests.',
  },
  {
    question: 'How can I get details about a diagnostic test?',
    answer:
      'Visit the Tests & Packages page to explore details about diagnostic tests and available health packages.',
  },
  {
    question: "Do members receive discounts on doctor's consultations?",
    answer:
      "Yes. Premium Membership includes special discounts on doctor's consultation fees.",
  },
]

const finalTrustValues = trustStatistics.map(({ value }) => value)
const trustNumberFormatter = new Intl.NumberFormat('en-US')

const membershipHighlights = [
  {
    icon: UsersRound,
    title: 'Add up to five family members or friends',
    description: 'They can enjoy membership benefits alongside you.',
  },
  {
    icon: Stethoscope,
    title: "Special discounts on doctor's consultation fees",
    description: 'Enjoy savings on consultation fees, too.',
  },
]

function TrustStatistics() {
  const statisticsRef = useRef<HTMLElement>(null)
  const [animationEnabled] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return typeof IntersectionObserver !== 'undefined' && !reducedMotion
  })
  const [counts, setCounts] = useState(() =>
    animationEnabled ? trustStatistics.map(() => 0) : finalTrustValues,
  )

  useEffect(() => {
    if (!animationEnabled) return

    const section = statisticsRef.current
    if (!section) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        observer.disconnect()
        let startTime: number | null = null
        const duration = 950
        const stagger = 130
        const animate = (time: number) => {
          if (startTime === null) startTime = time
          const elapsed = time - startTime
          const nextCounts = trustStatistics.map(({ value }, index) => {
            const progress = Math.min(
              1,
              Math.max(0, (elapsed - index * stagger) / duration),
            )
            const easedProgress = 1 - Math.pow(1 - progress, 3)
            return Math.floor(value * easedProgress)
          })

          setCounts(nextCounts)

          if (elapsed < duration + stagger * (trustStatistics.length - 1)) {
            frame = requestAnimationFrame(animate)
          } else {
            setCounts(finalTrustValues)
          }
        }

        frame = requestAnimationFrame(animate)
      },
      { threshold: 0.25 },
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [animationEnabled])

  return (
    <section
      ref={statisticsRef}
      className="trust-statistics"
      aria-labelledby="trust-statistics-heading"
    >
      <div className="trust-statistics-inner">
        <h2 id="trust-statistics-heading" className="trust-statistics-heading">
          Our Journey in Numbers
        </h2>
        <ul className="trust-statistics-grid">
          {trustStatistics.map((statistic, index) => (
            <li className="trust-statistic" key={statistic.label}>
              <h3
                className="trust-statistic-value"
                aria-label={`${trustNumberFormatter.format(statistic.value)} plus`}
              >
                {trustNumberFormatter.format(counts[index])}
                <span aria-hidden="true">+</span>
              </h3>
              <p className="trust-statistic-label">{statistic.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function MembershipIntroduction() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return reducedMotion || typeof IntersectionObserver === 'undefined'
  })

  useEffect(() => {
    if (isVisible) return

    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={`membership-introduction${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="membership-introduction-heading"
    >
      <div className="membership-introduction-inner">
        <div className="membership-introduction-copy">
          <span className="membership-introduction-eyebrow">
            More Benefits, Together
          </span>
          <h2 id="membership-introduction-heading">
            Healthcare Benefits That Extend{' '}
            <span>Beyond You.</span>
          </h2>
          <div className="membership-introduction-savings">
            <strong>30–50%</strong>
            <span>discounts on diagnostic services</span>
          </div>
        </div>

        <div className="membership-introduction-details">
          <p className="membership-introduction-description">
            Make healthcare more rewarding with OryLabs Premium Membership.
            Enjoy exclusive savings on diagnostic services and special benefits
            for the people who matter most.
          </p>
          <ul className="membership-introduction-highlights">
            {membershipHighlights.map(({ icon: Icon, title, description }) => (
              <li className="membership-introduction-highlight" key={title}>
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            className="membership-introduction-cta"
            to="/tests-packages#premium-membership"
          >
            Know More About Membership
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function WellnessPackagesShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return reducedMotion || typeof IntersectionObserver === 'undefined'
  })

  useEffect(() => {
    if (isVisible) return

    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={`wellness-showcase${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="wellness-showcase-heading"
    >
      <div className="wellness-showcase-inner">
        <header className="wellness-showcase-header">
          <span className="wellness-showcase-eyebrow">Explore Our Packages</span>
          <h2 id="wellness-showcase-heading">
            Make Preventive Healthcare a Priority.
          </h2>
          <p>
            Explore thoughtfully designed health screening packages to help
            you stay informed about your wellbeing.
          </p>
        </header>

        <div className="wellness-showcase-grid">
          {wellnessPackagePreviews.map((pkg) => (
            <Link
              className="wellness-showcase-card"
              to={`/tests-packages#package-${pkg.id}`}
              key={pkg.id}
            >
              <h3>{pkg.name}</h3>
              <p className="wellness-showcase-price">{pkg.price}</p>
              <p className="wellness-showcase-description">{pkg.description}</p>
              <div className="wellness-showcase-card-footer">
                <span>{pkg.listedTests} Listed Tests</span>
                <span className="wellness-showcase-view">
                  View Package
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          className="wellness-showcase-cta"
          to="/tests-packages#health-packages"
        >
          Explore All Packages
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

function FrequentlyAskedQuestions() {
  const sectionRef = useRef<HTMLElement>(null)
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return reducedMotion || typeof IntersectionObserver === 'undefined'
  })

  useEffect(() => {
    if (isVisible) return

    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={`faq-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="faq-section-heading"
    >
      <div className="faq-section-inner">
        <div className="faq-section-copy">
          <span className="faq-section-eyebrow">Need a Little Clarity?</span>
          <h2 id="faq-section-heading">A Few Things You Might Be Wondering.</h2>
          <p>
            Find quick answers to common questions about our services,
            packages and membership.
          </p>
          <div className="faq-contact">
            <p>Still have questions? We&apos;re happy to help.</p>
            <Link to="/contact">
              Contact us
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="faq-section-accordion">
          {frequentlyAskedQuestions.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index
            const questionId = `faq-question-${index}`
            const answerId = `faq-answer-${index}`

            return (
              <article
                className={`faq-item${isOpen ? ' is-open' : ''}`}
                key={question}
              >
                <h3 className="faq-item-heading">
                  <button
                    id={questionId}
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-question-icon" aria-hidden="true">
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  className={`faq-answer${isOpen ? ' is-open' : ''}`}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FinalCallToAction() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return reducedMotion || typeof IntersectionObserver === 'undefined'
  })

  useEffect(() => {
    if (isVisible) return

    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={`final-cta${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="final-cta-heading"
    >
      <div className="final-cta-inner">
        <span className="final-cta-eyebrow">Your Health, Our Priority</span>
        <svg
          className="final-cta-heartbeat"
          viewBox="0 0 112 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 12h31l8-7 10 14 9-11 7 4h43"
            stroke="#25845B"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="8" r="2" fill="#C94C50" />
        </svg>
        <h2 id="final-cta-heading">Small Steps Today. A Healthier Tomorrow.</h2>
        <p>
          Stay informed, take charge of your wellbeing and make preventive
          healthcare a part of your routine with OryLabs.
        </p>
        <div className="final-cta-actions">
          <Link
            className="final-cta-button final-cta-primary"
            to="/tests-packages#health-packages"
          >
            Explore Health Packages
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            className="final-cta-button final-cta-secondary"
            to="/tests-packages#premium-membership"
          >
            Explore Membership
          </Link>
          <Link
            className="final-cta-button final-cta-contact"
            to="/contact"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}

function LocationPreview() {
  return (
    <aside className="location-preview" aria-label="Find a laboratory">
      <div className="location-preview-icon" aria-hidden="true">
        <MapPin size={22} />
      </div>
      <div className="location-preview-copy">
        <p>Looking for a nearby lab?</p>
        <span>Explore supplied map pins and plan your visit.</span>
      </div>
      <Link to="/#our-locations">
        Find a Lab
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </aside>
  )
}

function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [autoPlayPaused, setAutoPlayPaused] = useState(() => {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })
  const [isInteracting, setIsInteracting] = useState(false)
  const [purposeVisible, setPurposeVisible] = useState(() => {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })
  const purposeRef = useRef<HTMLElement>(null)
  const touchStartX = useRef<number | null>(null)
  const location = useLocation()

  useEffect(() => {
    if (autoPlayPaused || isInteracting) return

    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % 2)
    }, 7000)

    return () => window.clearInterval(timer)
  }, [autoPlayPaused, isInteracting])

  useEffect(() => {
    if (location.hash !== '#our-locations') return

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('our-locations')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash])

  useEffect(() => {
    const section = purposeRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPurposeVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const changeSlide = (nextSlide: number) => {
    setActiveSlide((nextSlide + 2) % 2)
    setAutoPlayPaused(true)
    setIsInteracting(false)
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
    setIsInteracting(true)
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current
    const endX = event.changedTouches[0]?.clientX
    touchStartX.current = null
    setIsInteracting(false)

    if (startX === null || endX === undefined || Math.abs(endX - startX) < 55) {
      return
    }

    changeSlide(activeSlide + (endX < startX ? 1 : -1))
  }

  return (
    <div className="home-page">
      <section
        className="home-hero"
        aria-label="Featured information"
        aria-roledescription="carousel"
        onPointerEnter={() => setIsInteracting(true)}
        onPointerLeave={() => setIsInteracting(false)}
        onFocus={() => setIsInteracting(true)}
        onBlur={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
            setIsInteracting(false)
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="home-header">
          <Header overHero />
        </div>

        <div className="home-hero-stage">
          <div
            className="home-hero-slide"
            role="group"
            aria-roledescription="slide"
            aria-label="1 of 2: Introduction to Ory Path Labs"
            hidden={activeSlide !== 0}
          >
            <div className="home-hero-copy">
              <p className="home-hero-eyebrow">Reliable diagnostics. Personal care.</p>
              <h1>Better Health Starts With Clear Answers.</h1>
              <p className="home-hero-description">
                Trusted diagnostic services, thoughtfully curated health packages
                and care for the people who matter most.
              </p>
              <div className="home-hero-actions">
                <Link className="home-hero-primary" to="/tests-packages#health-packages">
                  Explore Tests &amp; Packages
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link className="home-hero-secondary" to="/#our-locations">
                  Find a Lab
                </Link>
              </div>
            </div>
            <div className="home-hero-visual">
              <img
                src={purposeBanner}
                alt="Illustration of laboratory professionals and a patient"
                fetchPriority="high"
              />
              <span className="hero-visual-caption">Diagnostics, with care at every step.</span>
            </div>
          </div>

          <div
            className="home-hero-slide membership-hero-slide"
            role="group"
            aria-roledescription="slide"
            aria-label="2 of 2: Premium Membership"
            hidden={activeSlide !== 1}
          >
            <div className="home-hero-copy">
              <p className="home-hero-eyebrow">Ory Path Labs Premium Membership</p>
              <h2>More value in care, for you and your family.</h2>
              <p className="home-hero-description">
                Enjoy 30–50% discounts on diagnostic tests and special discounts
                on doctor&apos;s consultation fees.
              </p>
              <dl className="membership-hero-details">
                <div><dt>Membership fee</dt><dd>₹100/-</dd></div>
                <div><dt>Validity</dt><dd>1 year</dd></div>
                <div><dt>Family coverage</dt><dd>Up to 5 members</dd></div>
              </dl>
              <div className="home-hero-actions">
                <Link className="home-hero-primary" to="/contact#contact-location">
                  Get Your Membership
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link className="home-hero-secondary" to="/tests-packages#premium-membership">
                  See Membership Benefits
                </Link>
              </div>
            </div>
            <div className="home-hero-visual membership-hero-visual">
              <img
                src={heroBanner}
                alt="Ory Path Labs Premium Membership artwork with discounts on tests, doctor fees, family coverage and the membership fee"
                loading="lazy"
              />
            </div>
          </div>

          <div className="home-hero-controls">
            <button
              className="hero-arrow"
              type="button"
              aria-label="Show previous slide"
              onClick={() => changeSlide(activeSlide - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <div className="hero-pagination" role="group" aria-label="Choose a slide">
              {[0, 1].map((slide) => (
                <button
                  key={slide}
                  type="button"
                  className={activeSlide === slide ? 'is-active' : ''}
                  aria-label={`Show slide ${slide + 1}`}
                  aria-pressed={activeSlide === slide}
                  onClick={() => changeSlide(slide)}
                />
              ))}
            </div>
            <button
              className="hero-arrow"
              type="button"
              aria-label="Show next slide"
              onClick={() => changeSlide(activeSlide + 1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              className="hero-playback"
              type="button"
              aria-label={autoPlayPaused ? 'Play automatic slides' : 'Pause automatic slides'}
              aria-pressed={!autoPlayPaused}
              onClick={() => {
                setAutoPlayPaused(!autoPlayPaused)
                setIsInteracting(false)
              }}
            >
              {autoPlayPaused
                ? <Play size={15} aria-hidden="true" />
                : <Pause size={15} aria-hidden="true" />}
              <span>{autoPlayPaused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </section>

      <LocationPreview />

      <section
        ref={purposeRef}
        className={`home-purpose${purposeVisible ? ' is-visible' : ''}`}
        aria-labelledby="home-purpose-heading"
      >
        <div className="home-purpose-inner">
          <div className="home-purpose-copy">
            <span className="home-purpose-eyebrow">Our Purpose</span>
            <h2 id="home-purpose-heading">
              Better Healthcare Begins With{' '}
              <span>Better Awareness.</span>
            </h2>
            <p>
              At OryLabs, we believe quality healthcare should be accessible,
              reliable and rewarding. With over 18 years of experience, we aim
              to make diagnostic services more approachable through dependable
              testing, thoughtfully curated health packages and membership
              benefits that extend to the people who matter most.
            </p>
          </div>

          <div className="home-purpose-visual" aria-hidden="true">
            <img
              className="home-purpose-illustration"
              src={purposeBanner}
              alt=""
              width={1536}
              height={1234}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <TrustStatistics />
      <MembershipIntroduction />
      <WellnessPackagesShowcase />
      <FrequentlyAskedQuestions />
      <FinalCallToAction />
      <LocationDirectory />

      <div className="home-footer">
        <Footer />
      </div>
    </div>
  )
}

export default Home
