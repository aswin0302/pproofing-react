import { MotionConfig } from 'framer-motion'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import { getProductDetail } from '../data/productDetails'
import { getProductBySlug } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductApplications from '../sections/product/ProductApplications'
import ProductFeatures from '../sections/product/ProductFeatures'
import ProductHero from '../sections/product/ProductHero'
import ProductOverview from '../sections/product/ProductOverview'
import ProductSpecs from '../sections/product/ProductSpecs'
import RelatedProducts from '../sections/product/RelatedProducts'
import NotFound from './NotFound'
import './ProductDetail.css'

/**
 * Reusable product detail template. All content comes from
 * src/data/productDetails.js (copy, specs, SEO) and src/data/products.js (image).
 * Sections with no published content for a product are simply not rendered.
 */
function ProductDetail({ slug }) {
  const detail = getProductDetail(slug)
  const product = getProductBySlug(slug)

  usePageMeta(detail?.seo.title ?? 'Product | P&P Roofing', detail?.seo.description ?? '')

  if (!detail || !product) return <NotFound />

  return (
    // Respect prefers-reduced-motion for every scroll/hover animation below
    <MotionConfig reducedMotion="user">
      <div className="product-detail">
        <ProductHero product={product} detail={detail} />
        <ProductOverview name={product.name} description={detail.description} />
        {detail.features?.length > 0 && <ProductFeatures features={detail.features} />}
        <ProductSpecs specs={detail.specs} colours={detail.colours} />
        {detail.applications?.length > 0 && <ProductApplications applications={detail.applications} />}
        <RelatedProducts currentSlug={slug} slugs={detail.related} />
        <CtaBand
          id="product-cta-title"
          eyebrow="Product Enquiry"
          title="Need This Product for Your Project?"
          text="Share your requirements with our team. We'll help you explore the right roofing solution for your needs."
        >
          <Button to="/contact" size="lg">
            Get a Quote
          </Button>
          <Button to="/products" variant="outline" size="lg">
            View All Products
          </Button>
        </CtaBand>
      </div>
    </MotionConfig>
  )
}

export default ProductDetail
