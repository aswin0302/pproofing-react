import ProductCard from '../../components/ProductCard'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { products } from '../../data/products'
import './ProductCatalogue.css'

function ProductCatalogue() {
  return (
    <section className="section section--white" aria-labelledby="catalogue-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="catalogue-title"
            eyebrow="Product Range"
            title="Explore Our Products"
            description="Discover roofing and building solutions for residential, commercial and industrial applications."
          />
        </Reveal>

        <ul className="catalogue-grid" role="list">
          {products.map((product, index) => (
            <li key={product.slug}>
              <Reveal className="catalogue-grid__item" delay={(index % 4) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductCatalogue
