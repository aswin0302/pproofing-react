import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../assets/logos/logo-new-PP.png'
import { company, getProductLink, navLinks } from '../data/navigation'
import { products } from '../data/products'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__grid">
        {/* Column 1 — Brand */}
        <div className="footer__col footer__brand">
          <Link to="/" className="footer__logo" aria-label="P&P Roofing – home">
            <img src={logo} alt="" width="359" height="136" loading="lazy" />
          </Link>
          <p className="footer__about">
            {company.tagline}. Roofing sheets, ventilators, polycarbonate sheets, coils, purlins, panels,
            decking and screws from Coimbatore.
          </p>
          <ul className="footer__social" aria-label="P&P Roofing on social media">
            {company.social.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 — Quick links */}
        <nav className="footer__col" aria-labelledby="footer-quick-links">
          <h2 className="footer__heading" id="footer-quick-links">
            Quick Links
          </h2>
          <ul className="footer__list">
            {navLinks.map(({ label, footerLabel, to }) => (
              <li key={to}>
                <Link to={to} className="footer__link">
                  {footerLabel ?? label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Column 3 — Products */}
        <nav className="footer__col" aria-labelledby="footer-products">
          <h2 className="footer__heading" id="footer-products">
            Our Products
          </h2>
          <ul className="footer__list">
            {products.map(({ slug, name }) => (
              <li key={slug}>
                <Link to={getProductLink(slug)} className="footer__link">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Column 4 — Contact */}
        <div className="footer__col">
          <h2 className="footer__heading">Contact</h2>
          <address className="footer__contact">
            <p className="footer__contact-item">
              <MapPin aria-hidden="true" size={18} />
              <span>
                {company.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < company.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </span>
            </p>
            <p className="footer__contact-item">
              <Phone aria-hidden="true" size={18} />
              <a href={company.phone.href} className="footer__link">
                {company.phone.display}
              </a>
            </p>
            <p className="footer__contact-item">
              <Mail aria-hidden="true" size={18} />
              <a href={`mailto:${company.email}`} className="footer__link">
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="container">
        <div className="footer__bottom">
          <small>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  )
}

export default Footer
