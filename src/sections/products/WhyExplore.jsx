import { BadgeCheck, HeartHandshake, RefreshCw, Wallet } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './WhyExplore.css'

// Based on the company messaging published on pandproofing.in (about page).
const points = [
  {
    icon: BadgeCheck,
    title: 'Product Quality',
    text: 'A commitment to providing quality roofing products.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Approach',
    text: 'Excellent customer service before and after the job is completed.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Improvement',
    text: 'Ongoing research and development behind what we offer.',
  },
  {
    icon: Wallet,
    title: 'Affordable Solutions',
    text: 'Roofing solutions made available at fair, affordable prices.',
  },
]

function WhyExplore() {
  return (
    <section className="section" aria-labelledby="why-explore-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="why-explore-title"
            eyebrow="Why P&P Roofing"
            title="Why Explore P&P Roofing Products?"
          />
        </Reveal>

        <ul className="why-explore-grid" role="list">
          {points.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal className="why-explore-grid__reveal" delay={(index % 4) * 0.06}>
                <article className="why-explore-card">
                  <span className="why-explore-card__icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.75} />
                  </span>
                  <h3 className="why-explore-card__title">{title}</h3>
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

export default WhyExplore
