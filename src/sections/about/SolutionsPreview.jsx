import Button from '../../components/Button'
import ProductCard from '../../components/ProductCard'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { getProductBySlug } from '../../data/products'
import './SolutionsPreview.css'

const featuredSlugs = ['roofing-sheets', 'polycarbonate-sheets', 'air-ventilators']

function SolutionsPreview() {
  return (
    <section className="section" aria-labelledby="solutions-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="solutions-title"
            eyebrow="Our Products"
            title="Solutions for Every Roofing Need"
            description="From roofing sheets to ventilation, explore the products we offer for homes, industrial buildings and commercial spaces."
          />
        </Reveal>

        <ul className="solutions-grid" role="list">
          {featuredSlugs.map((slug, index) => (
            <li key={slug}>
              <Reveal className="solutions-grid__item" delay={index * 0.08}>
                <ProductCard product={getProductBySlug(slug)} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="solutions__cta">
          <Button to="/products">Explore All Products</Button>
        </div>
      </div>
    </section>
  )
}

export default SolutionsPreview
