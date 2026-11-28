import Header from '../components/Header'
import Footer from '../components/Footer'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarDays,
  ChevronDown,
  Droplets,
  Search,
  Stethoscope,
  UsersRound,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import './TestsPackages.css'

const wellnessPackages = [
  {
    id: 'wellness-basic',
    name: 'Wellness Basic',
    price: '₹999',
    description: 'Essential health screening.',
    tests: [
      'Complete Blood Count (CBC)',
      'Kidney Function Test (with Electrolytes)',
      'Lipid Profile',
      'Thyroid Function Test (TFT)',
      'Urine Routine',
      'Random Blood Sugar Test',
      'Blood Sugar (Fasting)',
      'Liver Function Test (LFT) ADV',
    ],
  },
  {
    id: 'wellness-standard',
    name: 'Wellness Standard',
    price: '₹1,399',
    description: 'Health screening with additional metabolic and iron profile investigations.',
    tests: [
      'Complete Blood Count (CBC)',
      'Kidney Function Test (with Electrolytes)',
      'Lipid Profile',
      'Thyroid Function Test (TFT)',
      'Urine Routine',
      'Random Blood Sugar Test',
      'HbA1c / Glycosylated',
      'Iron Profile Test',
    ],
  },
  {
    id: 'wellness-advance',
    name: 'Wellness Advance',
    price: '₹1,799',
    description: 'Expanded health screening with additional nutritional and metabolic investigations.',
    tests: [
      'Complete Blood Count (CBC)',
      'Kidney Function Test (with Electrolytes)',
      'Random Blood Sugar Test',
      'Urine Routine',
      'Vitamin B12',
      'HbA1c / Glycosylated',
      'Iron Profile Test',
      'Thyroid Function Test (TFT)',
      'Lipid Profile',
      'Blood Sugar (Fasting)',
      'Liver Function Test (LFT) ADV',
    ],
  },
  {
    id: 'wellness-premium',
    name: 'Wellness Premium',
    price: '₹2,199',
    description: 'An extended health screening package including vitamin and nutritional investigations.',
    premium: true,
    tests: [
      'Complete Blood Count (CBC)',
      'Kidney Function Test (with Electrolytes)',
      'Random Blood Sugar Test',
      'Lipid Profile',
      'Thyroid Function Test (TFT)',
      'HbA1c / Glycosylated',
      'Iron Profile Test',
      'Vitamin B12',
      'Vitamin D (25-OH)',
      'Blood Sugar (Fasting)',
      'Liver Function Test (LFT) ADV',
    ],
  },
]

const testCategories = [
  'All Tests',
  'Hematology',
  'Kidney & Urine',
  'Liver Function',
  'Thyroid',
  'Diabetes',
  'Lipid Profile',
  'Vitamins & Minerals',
  'Fever & Infection',
] as const

type IndividualTest = {
  name: string
  category: (typeof testCategories)[number]
  description: string
  measures: string
  sample: string
  preparation: string
}

const individualTests: IndividualTest[] = [
  {
    name: 'Complete Blood Count (CBC)',
    category: 'Hematology',
    description: 'A routine blood investigation that evaluates major components of blood.',
    measures: 'Red blood cells, white blood cells, haemoglobin and platelets.',
    sample: 'EDTA whole blood.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Kidney Function Test',
    category: 'Kidney & Urine',
    description: 'A kidney-related blood investigation commonly performed to assess kidney function markers.',
    measures: 'Kidney function markers and, when included, relevant electrolytes.',
    sample: 'Blood sample; exact specimen to be confirmed with the laboratory.',
    preparation: 'Follow laboratory instructions for any fasting or fluid requirements.',
  },
  {
    name: 'Lipid Profile',
    category: 'Lipid Profile',
    description: 'A blood profile used to evaluate lipid levels.',
    measures: 'Lipid fractions included in the laboratory panel.',
    sample: 'Blood sample.',
    preparation: 'Fasting requirements should be confirmed with the laboratory.',
  },
  {
    name: 'Thyroid Function Test (TFT)',
    category: 'Thyroid',
    description: 'A laboratory panel used to assess thyroid function.',
    measures: 'Thyroid hormone markers included in the laboratory panel.',
    sample: 'Blood sample.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Urine Routine',
    category: 'Kidney & Urine',
    description: 'A routine urine examination used to assess general urine findings.',
    measures: 'Physical, chemical and microscopic characteristics where included.',
    sample: 'Urine specimen.',
    preparation: 'Provide a clean urine specimen according to laboratory instructions.',
  },
  {
    name: 'Complete Urine Analysis',
    category: 'Kidney & Urine',
    description: 'A comprehensive urine analysis performed from a urine specimen.',
    measures: 'Urine constituents and microscopic findings included in the analysis.',
    sample: 'Urine specimen.',
    preparation: 'Provide the specimen according to laboratory instructions.',
  },
  {
    name: 'Random Blood Sugar',
    category: 'Diabetes',
    description: 'A blood glucose test performed without scheduling it around a fast.',
    measures: 'Glucose level in a blood sample taken at the testing time.',
    sample: 'Blood sample.',
    preparation: 'No fasting requirement is stated for random blood sugar.',
  },
  {
    name: 'Fasting Blood Sugar',
    category: 'Diabetes',
    description: 'A blood glucose test performed after the fasting period specified by the laboratory.',
    measures: 'Glucose level in a fasting blood sample.',
    sample: 'Blood sample.',
    preparation: 'Follow the fasting period instructed by the laboratory.',
  },
  {
    name: 'HbA1c / Glycosylated Hemoglobin',
    category: 'Diabetes',
    description: 'A blood test used to assess average glycaemic status over the preceding period.',
    measures: 'Glycosylated haemoglobin level.',
    sample: 'Blood sample.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Iron Profile',
    category: 'Vitamins & Minerals',
    description: 'A blood panel that evaluates markers related to iron status.',
    measures: 'The iron-related markers included in the laboratory panel.',
    sample: 'Blood sample.',
    preparation: 'Follow laboratory instructions for collection and fasting.',
  },
  {
    name: 'Vitamin B12',
    category: 'Vitamins & Minerals',
    description: 'A blood test used to measure vitamin B12 levels.',
    measures: 'Vitamin B12 concentration.',
    sample: 'Blood sample.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Vitamin D (25-OH)',
    category: 'Vitamins & Minerals',
    description: 'A blood test used to measure the 25-hydroxy vitamin D level.',
    measures: '25-hydroxy vitamin D concentration.',
    sample: 'Blood sample.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Liver Function Test',
    category: 'Liver Function',
    description: 'A blood panel that evaluates liver function markers.',
    measures: 'The liver-related enzymes and proteins included in the laboratory panel.',
    sample: 'Blood sample.',
    preparation: 'Follow laboratory instructions for fasting or medication guidance.',
  },
  {
    name: 'ALT / SGPT',
    category: 'Liver Function',
    description: 'A blood test that measures the liver enzyme alanine transaminase.',
    measures: 'Alanine transaminase (ALT/SGPT) activity.',
    sample: 'Serum.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'AST / SGOT',
    category: 'Liver Function',
    description: 'A blood test that measures the liver enzyme aspartate aminotransferase.',
    measures: 'Aspartate aminotransferase (AST/SGOT) activity.',
    sample: 'Serum.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'ESR',
    category: 'Fever & Infection',
    description: 'A blood test that measures the rate at which red blood cells settle.',
    measures: 'Erythrocyte sedimentation rate.',
    sample: 'Blood sample.',
    preparation: 'No specific preparation stated. Follow laboratory instructions.',
  },
  {
    name: 'Malaria Antigen',
    category: 'Fever & Infection',
    description: 'A laboratory test used to detect malarial antigens.',
    measures: 'Malarial falciparum and vivax antigens where included.',
    sample: 'Blood sample.',
    preparation: 'No fasting requirement is stated. Follow laboratory instructions.',
  },
  {
    name: 'Malaria Parasite Identification',
    category: 'Fever & Infection',
    description: 'A microscopic laboratory test used to identify malaria parasites.',
    measures: 'Presence and identification of malaria parasites.',
    sample: 'Blood sample.',
    preparation: 'No fasting requirement is stated. Follow laboratory instructions.',
  },
  {
    name: 'Widal Test',
    category: 'Fever & Infection',
    description: 'A serological test included in fever-related laboratory investigations.',
    measures: 'Slide-test reactions for relevant Salmonella antibodies.',
    sample: 'Serum.',
    preparation: 'No fasting requirement is stated. Follow laboratory instructions.',
  },
  {
    name: 'Salmonella Typhi IgG',
    category: 'Fever & Infection',
    description: 'A serum test used to detect IgG antibodies associated with Salmonella Typhi.',
    measures: 'Salmonella Typhi IgG antibody markers.',
    sample: 'Serum.',
    preparation: 'No fasting requirement is stated. Follow laboratory instructions.',
  },
  {
    name: 'Salmonella Typhi IgM',
    category: 'Fever & Infection',
    description: 'A serum test used to detect IgM antibodies associated with Salmonella Typhi.',
    measures: 'Salmonella Typhi IgM antibody markers.',
    sample: 'Serum.',
    preparation: 'No fasting requirement is stated. Follow laboratory instructions.',
  },
]

function WellnessCard({ pkg }: { pkg: (typeof wellnessPackages)[number] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article
      id={`package-${pkg.id}`}
      className={`wellness-card${pkg.premium ? ' is-premium' : ''}`}
    >
      <div className="wellness-card-heading">
        <h4>{pkg.name}</h4>
        <p className="wellness-price">{pkg.price}</p>
      </div>
      <p className="wellness-description">{pkg.description}</p>
      <p className="test-count">{String(pkg.tests.length).padStart(2, '0')} Listed Tests</p>

      <button
        className="test-toggle"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <span>{expanded ? 'Hide Included Tests' : 'View Included Tests'}</span>
        <ChevronDown className={expanded ? 'is-expanded' : ''} size={18} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className={`wellness-test-list${expanded ? ' is-open' : ''}`} aria-hidden={!expanded}>
        <ol>
          {pkg.tests.map((test) => (
            <li key={test}>{test}</li>
          ))}
        </ol>
      </div>
    </article>
  )
}

function IndividualTestCard({ test }: { test: IndividualTest }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="individual-test-card">
      <button
        className="individual-test-toggle"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <span className="individual-test-summary">
          <span className="individual-category">{test.category}</span>
          <span className="individual-name">{test.name}</span>
        </span>
        <ChevronDown className={expanded ? 'is-expanded' : ''} size={19} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className={`individual-test-details${expanded ? ' is-open' : ''}`} aria-hidden={!expanded}>
        <dl>
          <div>
            <dt>Description</dt>
            <dd>{test.description}</dd>
          </div>
          <div>
            <dt>What It Measures</dt>
            <dd>{test.measures}</dd>
          </div>
          <div>
            <dt>Sample Required</dt>
            <dd>{test.sample}</dd>
          </div>
          <div>
            <dt>Preparation</dt>
            <dd>{test.preparation}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

function TestsPackages() {
  const location = useLocation()
  const [testSearch, setTestSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<(typeof testCategories)[number]>('All Tests')

  useEffect(() => {
    const targetId = location.hash.slice(1)
    if (!targetId) return

    const target = document.getElementById(targetId)
    if (!target) return

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [location.hash])

  const filteredTests = individualTests.filter((test) => {
    const matchesCategory = selectedCategory === 'All Tests' || test.category === selectedCategory
    const matchesSearch = test.name.toLowerCase().includes(testSearch.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="app-page">
      <Header />
      <main className="tests-introduction">
        <div className="tests-introduction-inner">
          <p className="tests-eyebrow">Our Diagnostic Services</p>
          <span className="tests-accent" aria-hidden="true" />
          <h1>Our Tests &amp; Packages</h1>
          <p className="tests-description">
            Explore our range of diagnostic tests and carefully curated health packages,
            designed to help you make informed decisions about your health.
          </p>
        </div>
      </main>

      <section
        id="premium-membership"
        className="premium-membership"
        aria-labelledby="premium-membership-title"
      >
        <div className="premium-membership-inner">
          <div className="membership-main-grid">
            <div className="membership-offer">
              <p className="membership-eyebrow">Exclusive Membership Benefits</p>
              <h2 id="premium-membership-title">
                Get More Care with Our <span>Premium Membership</span>
              </h2>
              <p className="membership-description">
                Make healthcare more affordable for you and your family with exclusive savings
                on diagnostic tests and doctor consultation fees.
              </p>

              <div className="membership-discount" aria-label="30 to 50 percent special discounts on tests">
                <div className="discount-accent" aria-hidden="true" />
                <p className="discount-value">30% – 50%</p>
                <p className="discount-label">Special Discounts on Tests</p>
                <p className="discount-note">
                  Enjoy special savings on healthcare services throughout your membership period.
                </p>
              </div>
            </div>

            <div className="membership-benefits" aria-label="Membership benefits">
              <article className="benefit-item">
                <Droplets className="benefit-icon" size={25} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3><span>01</span> Discounts on Blood Tests</h3>
                  <p>Get special discounts on blood tests and make routine health monitoring more affordable.</p>
                </div>
              </article>

              <article className="benefit-item">
                <Stethoscope className="benefit-icon" size={25} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3><span>02</span> Discounts on Doctor Consultation Fees</h3>
                  <p>Enjoy special discounts on doctor consultation fees.</p>
                </div>
              </article>

              <article className="benefit-item">
                <UsersRound className="benefit-icon" size={25} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3><span>03</span> Family Coverage</h3>
                  <p>Extend membership benefits to up to 5 family members under one membership.</p>
                </div>
              </article>

              <article className="benefit-item">
                <CalendarDays className="benefit-icon" size={25} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3><span>04</span> One-Year Validity</h3>
                  <p>Enjoy membership benefits for a full year from the applicable membership start date.</p>
                </div>
              </article>
            </div>
          </div>

          <div className="membership-bottom">
            <div className="membership-pricing" aria-label="Membership pricing and coverage">
              <div className="pricing-item pricing-fee">
                <BadgeIndianRupee size={25} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p>Membership Fee</p>
                  <strong>₹100/-</strong>
                </div>
              </div>
              <div className="pricing-item">
                <p>Validity</p>
                <strong>1 Year</strong>
              </div>
              <div className="pricing-item">
                <p>Family Coverage</p>
                <strong>Up to 5 Members</strong>
              </div>
            </div>

            <div className="membership-cta">
              <p>Take the first step towards smarter healthcare savings.</p>
              <Link className="membership-button" to="/contact#contact-location">
                <span>Get Your Membership</span>
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="health-packages"
        className="health-packages"
        aria-labelledby="health-packages-title"
      >
        <div className="health-packages-inner">
          <header className="packages-introduction">
            <p className="packages-eyebrow">Our Health Packages</p>
            <h2 id="health-packages-title">Choose Your Health Package</h2>
            <p>Thoughtfully curated diagnostic packages to help you stay informed about your health.</p>
          </header>

          <div className="package-group wellness-group">
            <header className="package-group-header">
              <div>
                <h3>Wellness Health Checkups</h3>
              </div>
              <p>Explore our range of health screening packages designed to cover different diagnostic requirements.</p>
            </header>

            <div className="wellness-grid">
              {wellnessPackages.map((pkg) => (
                <WellnessCard key={pkg.name} pkg={pkg} />
              ))}
            </div>
            <Link className="package-book-button" to="/contact#contact-location">
              <span>Book a Wellness Package</span>
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="package-group fever-group">
            <header className="package-group-header">
              <div>
                <h3>Fever Diagnostic Panels</h3>
              </div>
              <p>Specialized diagnostic panels featuring investigations used in fever evaluation.</p>
            </header>

            <div className="fever-grid">
              <article className="fever-card">
                <header className="fever-card-header">
                  <div>
                    <p className="panel-code">Test Code: P262</p>
                    <h4>Fever Panel Basic Plus</h4>
                  </div>
                  <span className="discount-badge">50% OFF</span>
                </header>

                <div className="fever-pricing">
                  <p><span>Offer Price</span><strong>₹599</strong></p>
                  <p><span>Original MRP</span><del>₹1,200</del></p>
                  <p><span>Parameters Included</span><strong>06</strong></p>
                </div>

                <div className="fever-tests">
                  <h5>Included Tests</h5>
                  <ol>
                    <li>Complete Blood Count (CBC)</li>
                    <li>Complete Urine Analysis (CUE)</li>
                    <li>Erythrocyte Sedimentation Rate (ESR)</li>
                    <li>Malarial Falciparum and Vivax Antigen (Parasitic V &amp; F)</li>
                    <li>Malaria Parasite Identification</li>
                    <li>Widal Test (Slide Test) – Serum</li>
                  </ol>
                </div>

                <dl className="fever-details">
                  <div>
                    <dt>Sample Required</dt>
                    <dd>Serum / EDTA Whole Blood</dd>
                  </div>
                  <div>
                    <dt>Fasting</dt>
                    <dd>Not Required</dd>
                  </div>
                  <div>
                    <dt>Report Turnaround Time</dt>
                    <dd>2–3 Hours</dd>
                  </div>
                </dl>
              </article>

              <article className="fever-card">
                <header className="fever-card-header">
                  <div>
                    <p className="panel-code">Fever Diagnostic Panel</p>
                    <h4>Fever Panel Pro</h4>
                  </div>
                  <span className="discount-badge">50% OFF</span>
                </header>

                <div className="fever-pricing">
                  <p><span>Offer Price</span><strong>₹1,000</strong></p>
                  <p><span>Original MRP</span><del>₹2,000</del></p>
                  <p><span>Parameters Included</span><strong>09</strong></p>
                </div>

                <div className="fever-tests">
                  <h5>Included Tests</h5>
                  <ol>
                    <li>Alanine Transaminase (ALT/SGPT) – Serum</li>
                    <li>Aspartate Aminotransferase (SGOT) – Serum</li>
                    <li>Complete Blood Count (CBC)</li>
                    <li>Complete Urine Analysis (CUE)</li>
                    <li>Erythrocyte Sedimentation Rate (ESR)</li>
                    <li>Malarial Falciparum and Vivax Antigen (Parasitic V &amp; F)</li>
                    <li>Malaria Parasite Identification</li>
                    <li>Salmonella Typhi IgG (Typhidot) – Serum</li>
                    <li>Salmonella Typhi IgM (TYPHI DOT) – Serum</li>
                  </ol>
                </div>

                <dl className="fever-details">
                  <div>
                    <dt>Sample Required</dt>
                    <dd>Serum / EDTA Whole Blood</dd>
                  </div>
                  <div>
                    <dt>Fasting</dt>
                    <dd>Not Required</dd>
                  </div>
                  <div>
                    <dt>Report Turnaround Time</dt>
                    <dd>2–3 Working Hours</dd>
                  </div>
                </dl>
              </article>
            </div>
            <Link className="package-book-button fever-book-button" to="/contact#contact-location">
              <span>Book a Fever Panel</span>
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="individual-tests" aria-labelledby="individual-tests-title">
        <div className="individual-tests-inner">
          <header className="individual-tests-introduction">
            <p>Diagnostic Test Directory</p>
            <h2 id="individual-tests-title">Explore Individual Tests</h2>
            <p>Find the diagnostic test you are looking for through our range of laboratory investigations.</p>
          </header>

          <div className="test-directory-controls">
            <label className="test-search">
              <Search size={19} strokeWidth={1.8} aria-hidden="true" />
              <span className="sr-only">Search tests by name</span>
              <input
                type="search"
                value={testSearch}
                onChange={(event) => setTestSearch(event.target.value)}
                placeholder="Search tests by name..."
              />
              {testSearch && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setTestSearch('')}
                >
                  <X size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </label>

            <div className="test-filter-row">
              <div className="test-filter-chips" aria-label="Filter tests by category">
                {testCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={selectedCategory === category ? 'is-active' : ''}
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              {(testSearch || selectedCategory !== 'All Tests') && (
                <button
                  type="button"
                  className="clear-test-filters"
                  onClick={() => {
                    setTestSearch('')
                    setSelectedCategory('All Tests')
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="individual-test-results" aria-live="polite">
            {filteredTests.length > 0 ? (
              <>
                <p className="test-results-count">
                  {filteredTests.length} {filteredTests.length === 1 ? 'test' : 'tests'} found
                </p>
                <div className="individual-test-grid">
                  {filteredTests.map((test) => (
                    <IndividualTestCard key={test.name} test={test} />
                  ))}
                </div>
              </>
            ) : (
              <div className="no-test-results">
                <h3>No matching tests found</h3>
                <p>Try a different test name or clear your category filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setTestSearch('')
                    setSelectedCategory('All Tests')
                  }}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default TestsPackages
