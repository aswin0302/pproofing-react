import { Quote } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { testimonials } from '../../data/testimonials'
import './Testimonials.css'

function Testimonials() {
  return (
    <section className="section section--white" aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="testimonials-title"
            eyebrow="Customer Feedback"
            title="What Our Customers Say"
          />
        </Reveal>

        <ul className="testimonials-grid" role="list">
          {testimonials.map(({ name, town, text }, index) => (
            <li key={name}>
              <Reveal className="testimonials-grid__reveal" delay={index * 0.08}>
                <figure className="testimonial">
                  <span className="testimonial__icon" aria-hidden="true">
                    <Quote size={20} />
                  </span>
                  <blockquote className="testimonial__quote">
                    <p>{text}</p>
                  </blockquote>
                  <figcaption className="testimonial__author">
                    <strong>{name}</strong>
                    <span>{town}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Testimonials
