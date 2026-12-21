import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductLink } from '../data/navigation'
import './ProductCard.css'

/**
 * Product card: fixed 3:2 image, name, short description and a details link.
 * The whole card is clickable through the "View Details" link (stretched
 * with ::after), so there is a single, clearly labelled tab stop per card.
 * Expects an item from src/data/products.js.
 */
function ProductCard({
  product,
  headingLevel: Heading = 'h3',
  priority = false,
  to,
  actionLabel = 'View Details',
}) {
  const { slug, name, shortDescription, image, imageAlt, imageSize } = product
  // `to` / `actionLabel` let a page point the card somewhere else (e.g. an enquiry link)

  return (
    <article className="card card--hover product-card">
      <div className="product-card__media">
        <img
          src={image}
          alt={imageAlt}
          width={imageSize.width}
          height={imageSize.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <div className="product-card__body">
        <Heading className="product-card__title">{name}</Heading>
        <p className="product-card__description">{shortDescription}</p>
        <Link to={to ?? getProductLink(slug)} className="product-card__link">
          {actionLabel}
          <span className="sr-only"> – {name}</span>
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </article>
  )
}

export default ProductCard
