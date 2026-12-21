import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logos/logo-new-PP.png'
import { getProductLink, navLinks } from '../data/navigation'
import { products } from '../data/products'
import Button from './Button'
import './Header.css'

const DESKTOP_QUERY = '(min-width: 1025px)'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false) // mobile panel
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false) // desktop dropdown
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 8)

  const toggleRef = useRef(null)
  const dropdownRef = useRef(null)
  const dropdownButtonRef = useRef(null)

  const closeAll = useCallback(() => {
    setMenuOpen(false)
    setMobileProductsOpen(false)
    setDropdownOpen(false)
  }, [])

  // Subtle border/shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the open menu and returns focus to its trigger
  useEffect(() => {
    if (!menuOpen && !dropdownOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (dropdownOpen) dropdownButtonRef.current?.focus()
      else toggleRef.current?.focus()
      closeAll()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, dropdownOpen, closeAll])

  // Close the desktop dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return undefined
    const onPointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setDropdownOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [dropdownOpen])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  // Reset the mobile menu if the viewport grows to desktop width
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    const onChange = (event) => {
      if (event.matches) closeAll()
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [closeAll])

  const productLinks = products.map(({ slug, name }) => ({ slug, name }))

  return (
    <MotionConfig reducedMotion="user">
      <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="header__logo" onClick={closeAll} aria-label="P&P Roofing – home">
            <img src={logo} alt="" width="359" height="136" />
          </Link>

          {/* Toggle comes before the nav in DOM order so keyboard users reach it first */}
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>

          {/* Primary navigation (desktop inline, mobile slide-down panel) */}
          <nav
            id="primary-navigation"
            className={`header__nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Primary"
          >
            <ul className="header__list">
              {navLinks.map(({ label, to, end, dropdown }) =>
                dropdown ? (
                  <li
                    key={to}
                    ref={dropdownRef}
                    className="header__item header__item--dropdown"
                    onMouseEnter={() => window.matchMedia(DESKTOP_QUERY).matches && setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false)
                    }}
                  >
                    <div className="header__split">
                      <NavLink to={to} className="header__link" onClick={closeAll}>
                        {label}
                      </NavLink>
                      {/* Desktop: toggles the dropdown */}
                      <button
                        ref={dropdownButtonRef}
                        type="button"
                        className="header__chevron header__chevron--desktop"
                        aria-expanded={dropdownOpen}
                        aria-controls="products-dropdown"
                        onClick={() => setDropdownOpen((open) => !open)}
                      >
                        <ChevronDown aria-hidden="true" size={16} />
                        <span className="sr-only">{dropdownOpen ? 'Hide' : 'Show'} product categories</span>
                      </button>
                      {/* Mobile: toggles the accordion */}
                      <button
                        type="button"
                        className="header__chevron header__chevron--mobile"
                        aria-expanded={mobileProductsOpen}
                        aria-controls="products-mobile"
                        onClick={() => setMobileProductsOpen((open) => !open)}
                      >
                        <ChevronDown aria-hidden="true" size={20} />
                        <span className="sr-only">
                          {mobileProductsOpen ? 'Hide' : 'Show'} product categories
                        </span>
                      </button>
                    </div>

                    {/* Desktop dropdown */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.ul
                          id="products-dropdown"
                          className="header__dropdown"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                        >
                          {productLinks.map(({ slug, name }) => (
                            <li key={slug}>
                              <Link to={getProductLink(slug)} className="header__dropdown-link" onClick={closeAll}>
                                {name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>

                    {/* Mobile accordion */}
                    <AnimatePresence initial={false}>
                      {mobileProductsOpen && (
                        <motion.ul
                          id="products-mobile"
                          className="header__accordion"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {productLinks.map(({ slug, name }) => (
                            <li key={slug}>
                              <Link to={getProductLink(slug)} className="header__accordion-link" onClick={closeAll}>
                                {name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={to} className="header__item">
                    <NavLink to={to} end={end} className="header__link" onClick={closeAll}>
                      {label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>

            <Button to="/contact" size="sm" className="header__cta header__cta--mobile" onClick={closeAll}>
              Get a Quote
            </Button>
          </nav>

          <Button to="/contact" size="sm" className="header__cta header__cta--desktop" onClick={closeAll}>
            Get a Quote
          </Button>

        </div>
      </header>
    </MotionConfig>
  )
}

export default Header
