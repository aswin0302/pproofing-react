import { Building2 } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './ProductApplications.css'

function ProductApplications({ applications }) {
  return (
    <section className="detail-section" aria-labelledby="applications-heading">
      <div className="container">
        <Reveal>
          <SectionHeading id="applications-heading" eyebrow="Where It Is Used" title="Applications" />
        </Reveal>

        <ul className="application-list" role="list">
          {applications.map((application, index) => (
            <li key={application}>
              <Reveal className="application-list__reveal" delay={(index % 4) * 0.05}>
                <div className="application-chip">
                  <span className="application-chip__icon" aria-hidden="true">
                    <Building2 size={20} strokeWidth={1.75} />
                  </span>
                  <span>{application}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductApplications
