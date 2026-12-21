import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import AboutPreview from '../sections/home/AboutPreview'
import Applications from '../sections/home/Applications'
import FeaturedProducts from '../sections/home/FeaturedProducts'
import Hero from '../sections/home/Hero'
import ProductsSection from '../sections/home/ProductsSection'
import QuoteCTA from '../sections/home/QuoteCTA'
import Testimonials from '../sections/home/Testimonials'
import WhyChooseUs from '../sections/home/WhyChooseUs'

const PAGE_TITLE = 'P&P Roofing | Roofing Sheets, Ventilators, Polycarbonate & Building Materials, Coimbatore'
const PAGE_DESCRIPTION =
  'P&P Roofing, Coimbatore: roofing sheets, air ventilators, polycarbonate sheets, PPGL coils, purlins, PU sandwich panels, decking sheets and roofing screws. Get a quote today.'

// Sets the page title and meta description for this page and restores the
// defaults on leave, so index.html never ends up with duplicate <title> tags.
function usePageMeta(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    let meta = document.querySelector('meta[name="description"]')
    const created = !meta
    if (created) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    const previousDescription = meta.getAttribute('content')
    meta.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (created) meta.remove()
      else meta.setAttribute('content', previousDescription ?? '')
    }
  }, [title, description])
}

function Home() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION)

  return (
    <>
      {/* Respect prefers-reduced-motion for every scroll/hover animation below */}
      <MotionConfig reducedMotion="user">
        <Hero />
        <AboutPreview />
        <ProductsSection />
        <WhyChooseUs />
        <Applications />
        <FeaturedProducts />
        <Testimonials />
        <QuoteCTA />
      </MotionConfig>
    </>
  )
}

export default Home
