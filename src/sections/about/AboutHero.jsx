import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImg from '../../assets/images/roof-sheet.png'
import Reveal from '../../components/Reveal'
import './AboutHero.css'

function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="container about-hero__inner">
        <Reveal className="about-hero__content">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true" className="breadcrumb__sep">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page">About Us</li>
            </ol>
          </nav>

          <p className="eyebrow">About P&amp;P Roofing</p>
          <h1 id="about-hero-title" className="about-hero__title">
            Building Better Roofs. Protecting What Matters.
          </h1>
          <p className="about-hero__text text-lead">
            Started in Coimbatore in 2018 under the name Ayya Industries, P&amp;P Roofing focuses on roofing
            sheet manufacturing and quality roofing solutions, backed by continuous research and a
            commitment to customer satisfaction.
          </p>
        </Reveal>

        <Reveal className="about-hero__media" delay={0.1}>
          <div className="about-hero__frame">
            <img
              src={heroImg}
              alt="Red profiled roofing sheets installed on a pitched roof"
              width="407"
              height="268"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutHero
