import { BadgeCheck, RefreshCw, Users, Wallet } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './Principles.css'

// Themes drawn from the company's own messaging (pandproofing.in/about).
// Presented as guiding principles, not as certifications or formal policies.
const principles = [
  {
    icon: BadgeCheck,
    title: 'Quality Focus',
    text: 'A commitment to delivering quality roofing products.',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    text: 'Putting customer needs and service first.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Improvement',
    text: 'Research and ongoing improvement in what we offer.',
  },
  {
    icon: Wallet,
    title: 'Affordable Solutions',
    text: 'Making roofing solutions accessible at fair prices.',
  },
]

function Principles() {
  return (
    <section className="section section--white" aria-labelledby="principles-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="principles-title"
            eyebrow="What Guides Us"
            title="The Principles Behind Our Work"
            description="The themes that shape how we approach roofing products and customer service."
          />
        </Reveal>

        <ul className="principles-grid" role="list">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal className="principles-grid__reveal" delay={(index % 4) * 0.06}>
                <article className="principle-card">
                  <span className="principle-card__icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.75} />
                  </span>
                  <h3 className="principle-card__title">{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Principles
