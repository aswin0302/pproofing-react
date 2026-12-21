import { CircleCheck } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './ProductFeatures.css'

function ProductFeatures({ features }) {
  return (
    <section className="detail-section" aria-labelledby="features-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="features-title" eyebrow="Highlights" title="Features & Benefits" />
        </Reveal>

        <ul className="feature-grid" role="list">
          {features.map(({ title, text }, index) => (
            <li key={title}>
              <Reveal className="feature-grid__reveal" delay={(index % 3) * 0.06}>
                <article className="feature-card">
                  <span className="feature-card__icon" aria-hidden="true">
                    <CircleCheck size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="feature-card__title">{title}</h3>
                  {text && <p>{text}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductFeatures
