import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import './AboutCTA.css'

function AboutCTA() {
  return (
    <section className="section section--dark about-cta" aria-labelledby="about-cta-title">
      <div className="container">
        <Reveal className="about-cta__inner">
          <div className="about-cta__copy">
            <p className="eyebrow">Contact Us</p>
            <h2 id="about-cta-title">Looking for the Right Roofing Solution?</h2>
            <p className="text-lead">
              Talk to our team about your roofing requirements. We&rsquo;re here to help you find the right
              solution.
            </p>
          </div>

          <div className="about-cta__actions">
            <Button to="/contact" size="lg">
              Get a Quote
            </Button>
            <Button to="/products" variant="outline" size="lg">
              Explore Products
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutCTA
