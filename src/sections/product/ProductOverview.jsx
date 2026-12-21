import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './ProductOverview.css'

function ProductOverview({ name, description }) {
  return (
    <section className="detail-section" aria-labelledby="overview-title">
      <div className="container overview">
        <Reveal>
          <SectionHeading id="overview-title" eyebrow="Overview" title={`About ${name}`} />
        </Reveal>
        <Reveal className="overview__text flow" delay={0.08}>
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default ProductOverview
