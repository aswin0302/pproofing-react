import Button from '../../components/Button'
import ProductCard from '../../components/ProductCard'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { products } from '../../data/products'
import './ProductsSection.css'

function ProductsSection() {
  return (
    <section className="section section--white" aria-labelledby="products-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="products-title"
            eyebrow="Our Products"
            title="Explore Our Roofing & Building Solutions"
            description="Discover our range of roofing and building products for different project requirements."
          />
        </Reveal>

        <ul className="product-grid" role="list">
          {products.map((product, index) => (
            <li key={product.slug}>
              <Reveal className="product-grid__item" delay={(index % 4) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="products-section__cta">
          <Button to="/products">View All Products</Button>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
