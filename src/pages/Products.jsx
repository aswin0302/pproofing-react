import { MotionConfig } from 'framer-motion'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductCatalogue from '../sections/products/ProductCatalogue'
import ProductsHero from '../sections/products/ProductsHero'
import WhyExplore from '../sections/products/WhyExplore'

const PAGE_TITLE = 'P&P Roofing Products | Roofing & Building Solutions'
const PAGE_DESCRIPTION =
  'Explore P&P Roofing products: roofing sheets, air ventilators, polycarbonate sheets, PPGL coils, purlins, PU sandwich panels, decking sheets and roofing screws. Request a quote today.'

function Products() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION)

  return (
    // Respect prefers-reduced-motion for every scroll/hover animation below
    <MotionConfig reducedMotion="user">
      <ProductsHero />
      <ProductCatalogue />
      <WhyExplore />
      <CtaBand
        id="products-cta-title"
        eyebrow="Product Enquiry"
        title="Need Help Choosing the Right Product?"
        text="Tell us about your project requirements. Our team can help you explore suitable roofing solutions."
      >
        <Button to="/contact" size="lg">
          Get a Quote
        </Button>
        <Button to="/contact" variant="outline" size="lg">
          Contact Us
        </Button>
      </CtaBand>
    </MotionConfig>
  )
}

export default Products
