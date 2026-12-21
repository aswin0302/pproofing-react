import { Eye, Target } from 'lucide-react'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './VisionMission.css'

const panels = [
  {
    key: 'vision',
    icon: Eye,
    title: 'Our Vision',
    text: 'By our continuous efforts in research and development, we are determined to provide the best-in-class roofing solutions and make them available at affordable costs to everyone.',
  },
  {
    key: 'mission',
    icon: Target,
    title: 'Our Mission',
    text: 'Our mission is to provide top-quality roofing services and products at fair prices. We strive to use advanced roofing technologies and methods while maintaining high safety standards. We take pride in providing excellent customer service before and after the job is completed. Our goal is to exceed customer expectations by delivering roofing solutions built to last.',
  },
]

function VisionMission() {
  return (
    <section className="section" aria-labelledby="vision-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="vision-title" eyebrow="Our Direction" title="Our Vision & Mission" />
        </Reveal>

        <div className="vm-grid">
          {panels.map(({ key, icon: Icon, title, text }, index) => (
            <Reveal key={key} className="vm-grid__item" delay={index * 0.08}>
              <article className={`vm-card vm-card--${key}`}>
                <span className="vm-card__icon" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.75} />
                </span>
                <h3 className="vm-card__title">{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisionMission
