import ProductCard from '../../components/ProductCard'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { getProductBySlug } from '../../data/products'
import './RelatedProducts.css'

function RelatedProducts({ currentSlug, slugs }) {
  // Never link a product to itself
  const related = slugs.filter((slug) => slug !== currentSlug).map(getProductBySlug).filter(Boolean)
  if (related.length === 0) return null

  return (
    <section className="detail-section" aria-labelledby="related-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="related-title" eyebrow="More Products" title="Explore Related Products" />
        </Reveal>

        <ul className="related-grid" role="list">
          {related.map((product, index) => (
            <li key={product.slug}>
              <Reveal className="related-grid__item" delay={index * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RelatedProducts
