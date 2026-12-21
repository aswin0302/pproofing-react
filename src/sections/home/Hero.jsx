import { useEffect, useRef, useSyncExternalStore } from 'react'
import heroVideo from '../../assets/videos/Hero-section_videos.mp4'
import heroPoster from '../../assets/images/roof-sheet.png'
import Button from '../../components/Button'
import './Hero.css'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function subscribe(callback) {
  const media = window.matchMedia(REDUCED_MOTION)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  )
}

function Hero() {
  const videoRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  // Pause the background video for visitors who prefer reduced motion
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (reducedMotion) video.pause()
    else video.play().catch(() => {})
  }, [reducedMotion])

  return (
    <section className="hero section--dark" aria-labelledby="hero-title">
      {/* Decorative background: the page does not rely on it to communicate anything */}
      <video
        ref={videoRef}
        className="hero__video"
        src={heroVideo}
        poster={heroPoster}
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow">P&amp;P Roofing</p>
        <h1 id="hero-title" className="hero__title">
          A Roof of Protection for Your Home
        </h1>
        <p className="hero__text text-lead">
          Explore dependable roofing and building solutions designed to support residential, commercial and
          industrial projects.
        </p>
        <div className="hero__actions">
          <Button to="/contact" size="lg">
            Get a Quote
          </Button>
          <Button to="/products" variant="outline" size="lg">
            View Products
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
