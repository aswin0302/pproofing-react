import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/navigation'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__inner">
        <Link to="/" className="footer__brand">
          P&amp;P Roofing
        </Link>

        <nav aria-label="Footer">
          <ul className="footer__list">
            {navLinks.map(({ label, to, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="footer__link">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer__legal">
        <small>&copy; {new Date().getFullYear()} P&amp;P Roofing. All rights reserved.</small>
      </div>
    </footer>
  )
}

export default Footer
