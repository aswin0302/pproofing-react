import { Check } from 'lucide-react'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { getProductLink } from '../../data/navigation'
import { getProductBySlug } from '../../data/products'
import './FeaturedProducts.css'

/*
 * Highlights are picked from the verified product data (src/data/products.js),
 * so nothing is repeated or invented here.
 */
const specPoints = (labels) => (product) =>
  labels.map((label) => {
    const spec = product.specs.find((item) => item.label === label)
    return `${spec.label}: ${spec.value}`
  })

const featured = [
  {
    slug: 'roofing-sheets',
    points: specPoints(['Tensile strength', 'Coating mass', 'Paint systems (PPGL only)']),
  },
  {
    slug: 'polycarbonate-sheets',
    points: specPoints(['Multiwall thickness', 'Compact and embossed thickness', 'Colours']),
  },
  {
    slug: 'air-ventilators',
    points: (product) => [product.features[2], product.features[0], product.features[4]],
  },
]

function FeaturedProducts() {
  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="featured-title"
            eyebrow="Product Highlights"
            title="Discover Our Featured Products"
          />
        </Reveal>

        <div className="featured">
          {featured.map(({ slug, intro, points }, index) => {
            const product = getProductBySlug(slug)
            return (
              <Reveal key={slug} className={`featured__row${index % 2 ? ' featured__row--reverse' : ''}`}>
                <div className="featured__media">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={product.imageSize.width}
                    height={product.imageSize.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="featured__content">
                  <h3 className="featured__title">{product.name}</h3>
                  <p className="featured__text">
                    {product.shortDescription}
                    {intro ? ` ${intro}` : ''}
                  </p>
                  <ul className="featured__points" role="list">
                    {points(product).map((point) => (
                      <li key={point}>
                        <span className="featured__check" aria-hidden="true">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Button to={getProductLink(slug)} variant="secondary">
                    Explore {product.name}
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
