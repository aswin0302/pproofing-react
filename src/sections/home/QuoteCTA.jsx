import { Phone } from 'lucide-react'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import { company } from '../../data/navigation'
import './QuoteCTA.css'

function QuoteCTA() {
  return (
    <section className="section section--dark quote-cta" aria-labelledby="quote-title">
      <div className="container">
        <Reveal className="quote-cta__inner">
          <div className="quote-cta__copy">
            <p className="eyebrow">Get a Quote</p>
            <h2 id="quote-title">Planning Your Next Roofing Project?</h2>
            <p className="text-lead">
              Get in touch with our team to discuss your roofing and building-material requirements.
            </p>
          </div>

          <div className="quote-cta__actions">
            <Button to="/contact" size="lg">
              Get a Quote
            </Button>
            <a href={company.phone.href} className="quote-cta__phone">
              <Phone aria-hidden="true" size={20} />
              <span>
                <span className="quote-cta__phone-label">Call us</span>
                {company.phone.display}
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default QuoteCTA
