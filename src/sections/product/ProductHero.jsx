import Breadcrumb from '../../components/Breadcrumb'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import './ProductHero.css'

function ProductHero({ product, detail }) {
  const { name, image, imageAlt, imageSize } = product

  return (
    <section className="product-hero" aria-labelledby="product-title">
      <div className="container product-hero__inner">
        <Reveal className="product-hero__content">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: name, to: detail.path },
            ]}
          />
          <p className="eyebrow">Product</p>
          <h1 id="product-title" className="product-hero__title">
            {name}
          </h1>
          <p className="product-hero__text text-lead">{detail.intro}</p>
          <div className="product-hero__actions">
            <Button to="/contact" size="lg">
              Get a Quote
            </Button>
            <Button to="/products" variant="outline" size="lg">
              Explore Products
            </Button>
          </div>
        </Reveal>

        <Reveal className="product-hero__media" delay={0.1}>
          <div className="product-hero__frame">
            <img src={image} alt={imageAlt} width={imageSize.width} height={imageSize.height} decoding="async" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ProductHero
