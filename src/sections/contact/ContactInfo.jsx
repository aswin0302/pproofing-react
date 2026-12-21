import { Mail, MapPin, Phone } from 'lucide-react'
import { directionsUrl } from '../../data/contact'
import { company } from '../../data/navigation'
import './ContactInfo.css'

function ContactInfo() {
  return (
    <ul className="info-list" role="list">
      <li className="info-card">
        <span className="info-card__icon" aria-hidden="true">
          <MapPin size={22} strokeWidth={1.75} />
        </span>
        <div className="info-card__body">
          <h3 className="info-card__title">Visit Us</h3>
          <address className="info-card__text">
            {company.addressLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </address>
          <a className="info-card__link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Get Directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </div>
      </li>

      <li className="info-card">
        <span className="info-card__icon" aria-hidden="true">
          <Phone size={22} strokeWidth={1.75} />
        </span>
        <div className="info-card__body">
          <h3 className="info-card__title">Call Us</h3>
          <a className="info-card__link" href={company.phone.href}>
            {company.phone.display}
          </a>
        </div>
      </li>

      <li className="info-card">
        <span className="info-card__icon" aria-hidden="true">
          <Mail size={22} strokeWidth={1.75} />
        </span>
        <div className="info-card__body">
          <h3 className="info-card__title">Email Us</h3>
          <a className="info-card__link" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>
      </li>
    </ul>
  )
}

export default ContactInfo
