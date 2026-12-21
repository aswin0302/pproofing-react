import { Mail, Phone } from 'lucide-react'
import supportImg from '../../assets/images/contact-support-hero.png'
import Breadcrumb from '../../components/Breadcrumb'
import Reveal from '../../components/Reveal'
import { company } from '../../data/navigation'
import './ContactHero.css'

function ContactHero() {
  return (
    <section className="contact-hero" aria-labelledby="contact-title">
      <div className="container contact-hero__inner">
        <Reveal className="contact-hero__content">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Contact Us', to: '/contact' },
            ]}
          />
          <p className="eyebrow">Get in Touch</p>
          <h1 id="contact-title" className="contact-hero__title">
            Let&rsquo;s Talk About Your Roofing Needs
          </h1>
          <p className="contact-hero__text text-lead">
            Need any kind of roofing help? Contact P&amp;P Roofing for product enquiries and roofing
            requirements. We look forward to discussing your needs and helping you find the right roofing
            solution.
          </p>
          <ul className="contact-hero__quick" role="list">
            <li>
              <a href={company.phone.href}>
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                {company.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                {company.email}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal className="contact-hero__media" delay={0.1}>
          <img
            src={supportImg}
            alt="P&P Roofing customer support representative wearing a headset, smiling at a laptop, with phone, email and location icons beside her"
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default ContactHero
