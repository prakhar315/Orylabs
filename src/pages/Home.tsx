import { ArrowDown, ArrowUpRight, Layers3, Sparkles } from 'lucide-react'
import heroImage from '../assets/hero.png'
import Footer from '../components/Footer'
import Header from '../components/Header'

function Home() {
  return (
    <div className="home-page" id="home">
      <Header />

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Independent digital studio</p>
            <h1 id="hero-title">
              Make room
              <br />
              for <span>what&apos;s next.</span>
            </h1>
            <p className="hero-description">
              We turn ambitious ideas into thoughtful digital experiences,
              products, and brands that move things forward.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore our work <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#about">
                Get to know us <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>Curiosity first. Good work always.</p>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract layered OryLabs artwork" role="img">
            <div className="art-glow" />
            <img src={heroImage} alt="" />
            <div className="art-caption">
              <span className="caption-dot" />
              <span>Ideas, taking shape</span>
              <span className="caption-index">01 / 03</span>
            </div>
            <span className="art-stamp">ORY<br />LABS</span>
          </div>

          <a className="scroll-cue" href="#work">
            <span>Scroll to explore</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </section>

        <section className="intro-section" id="about">
          <div className="section-label"><span>01</span> A little about us</div>
          <div className="intro-content">
            <h2>Small team. <span>Big-picture thinking.</span></h2>
            <p>
              OryLabs is a creative technology studio for people building a
              better kind of future. We bring strategy, design, and technology
              together to make the complex feel simple—and the possible feel
              real.
            </p>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-heading">
            <div>
              <div className="section-label"><span>02</span> How we help</div>
              <h2 id="work-title">Good ideas deserve <span>good making.</span></h2>
            </div>
            <a className="text-link work-link" href="#contact">
              Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon"><Sparkles size={20} aria-hidden="true" /></div>
              <span className="service-number">01</span>
              <h3>Strategy &amp; identity</h3>
              <p>Find your focus, tell your story, and make your brand unmistakable.</p>
            </article>
            <article className="service-card">
              <div className="service-icon"><Layers3 size={20} aria-hidden="true" /></div>
              <span className="service-number">02</span>
              <h3>Digital experiences</h3>
              <p>Design and build useful, delightful places for people to connect.</p>
            </article>
            <article className="service-card service-card-featured">
              <span className="featured-label">Made for what&apos;s next</span>
              <h3>Let&apos;s make something meaningful.</h3>
              <a href="#contact" aria-label="Contact OryLabs">
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
