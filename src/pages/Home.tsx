import { useState } from 'react'
import heroBanner from '../assets/hero banner.png'
import heroVideo from '../assets/hero video.mp4'
import Footer from '../components/Footer'
import Header from '../components/Header'
import './Home.css'

function Home() {
  const [videoComplete, setVideoComplete] = useState(false)

  return (
    <div className="home-page">
      <section className="home-hero" aria-label="Ory Path Labs">
        <div className="home-header">
          <Header />
        </div>

        <div className={`home-hero-track${videoComplete ? ' is-banner-visible' : ''}`}>
          <div className="home-hero-panel home-video-panel">
            <video
              autoPlay
              muted
              playsInline
              preload="auto"
              src={heroVideo}
              aria-hidden="true"
              onEnded={() => setVideoComplete(true)}
              onError={() => setVideoComplete(true)}
            />
          </div>
          <div className="home-hero-panel home-banner-panel" aria-hidden={!videoComplete}>
            <img src={heroBanner} alt="Ory Path Labs premium membership banner" />
          </div>
        </div>
      </section>

      <div className="home-footer">
        <Footer />
      </div>
    </div>
  )
}

export default Home
