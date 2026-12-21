import { Headset, Layers, Palette, ShieldCheck } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './WhyChooseUs.css'

// Every line is based on statements published on pandproofing.in.
const features = [
  {
    icon: ShieldCheck,
    title: 'Quality Materials',
    text: 'Weatherproof your home with quality roofing.',
  },
  {
    icon: Layers,
    title: 'Built to Last',
    text: 'Built for strength with lasting results.',
  },
  {
    icon: Headset,
    title: 'Customer Support',
    text: 'Excellent customer service before and after the job is completed.',
  },
  {
    icon: Palette,
    title: 'Standard Colour Options',
    text: 'Pre-painted roofing sheets supplied in a range of standard colours.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="why-title"
            eyebrow="Why Choose Us"
            title="Why Choose P&P Roofing?"
            description="Quality materials, lasting strength and service before and after every job."
          />
        </Reveal>

        <ul className="why-grid" role="list">
          {features.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal className="why-grid__reveal" delay={(index % 4) * 0.06}>
                <article className="card why-card">
                  <span className="why-card__icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.75} />
                  </span>
                  <h3 className="why-card__title">{title}</h3>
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

export default WhyChooseUs
