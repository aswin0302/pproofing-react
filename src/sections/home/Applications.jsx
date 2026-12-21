import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { getProductLink } from '../../data/navigation'
import { getProductBySlug } from '../../data/products'
import './Applications.css'

/*
 * No application photographs exist yet, so each card temporarily uses the most
 * relevant real product image (see `imageSlug`). Descriptions only use
 * applications listed on the product pages of pandproofing.in.
 */
const applications = [
  {
    title: 'Residential',
    text: 'Air ventilators, polycarbonate sheets and PU sandwich panels for houses and domestic spaces.',
    imageSlug: 'roofing-sheets',
    linkSlug: 'roofing-sheets',
  },
  {
    title: 'Industrial & Factories',
    text: 'Purlins, decking sheets and air ventilators for industrial buildings, plants and factories.',
    imageSlug: 'purlins',
    linkSlug: 'purlins',
  },
  {
    title: 'Warehouses',
    text: 'Air ventilators and polycarbonate sheets for warehouse roofing and ventilation.',
    imageSlug: 'air-ventilators',
    linkSlug: 'air-ventilators',
  },
  {
    title: 'Commercial',
    text: 'PU sandwich panels and decking sheets for malls, theaters, multiplexes and office buildings.',
    imageSlug: 'pu-sandwich-panels',
    linkSlug: 'pu-sandwich-panels',
  },
]

function Applications() {
  return (
    <section className="section section--white" aria-labelledby="applications-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="applications-title"
            eyebrow="Applications"
            title="Solutions for Different Spaces"
            description="See how P&P Roofing products can be relevant across different building and construction applications."
          />
        </Reveal>

        <ul className="applications-grid" role="list">
          {applications.map(({ title, text, imageSlug, linkSlug }, index) => {
            const { image, imageAlt, imageSize } = getProductBySlug(imageSlug)
            return (
              <li key={title}>
                <Reveal className="applications-grid__reveal" delay={(index % 4) * 0.06}>
                  <article className="application-card">
                    <div className="application-card__media">
                      <img
                        src={image}
                        alt={imageAlt}
                        width={imageSize.width}
                        height={imageSize.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="application-card__body">
                      <h3 className="application-card__title">{title}</h3>
                      <p>{text}</p>
                      <Link to={getProductLink(linkSlug)} className="application-card__link">
                        Explore Products
                        <span className="sr-only"> for {title}</span>
                        <ArrowRight aria-hidden="true" size={18} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Applications
