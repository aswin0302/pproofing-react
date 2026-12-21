import polycarbonateImg from '../../assets/images/polycarbonate.jpg'
import Breadcrumb from '../../components/Breadcrumb'
import Reveal from '../../components/Reveal'
import './ProductsHero.css'

function ProductsHero() {
  return (
    <section className="products-hero" aria-labelledby="products-hero-title">
      <div className="container products-hero__inner">
        <Reveal className="products-hero__content">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
            ]}
          />
          <p className="eyebrow">Our Products</p>
          <h1 id="products-hero-title" className="products-hero__title">
            Roofing Solutions Built for Every Need
          </h1>
          <p className="products-hero__text text-lead">
            Explore our range of roofing sheets, structural components and roofing accessories designed for
            a variety of building requirements.
          </p>
        </Reveal>

        <Reveal className="products-hero__media" delay={0.1}>
          <div className="products-hero__frame">
            <img
              src={polycarbonateImg}
              alt="Translucent polycarbonate roof panels on a steel frame"
              width="410"
              height="270"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ProductsHero
