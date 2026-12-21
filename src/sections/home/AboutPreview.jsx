import ppglCoilImg from '../../assets/images/ppgl-coil-img1.png'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './AboutPreview.css'

// Text is taken word for word from pandproofing.in (home and about pages).
function AboutPreview() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="container about">
        <Reveal className="about__content">
          <SectionHeading
            id="about-title"
            eyebrow="About Us"
            title="Roofing Solutions Built Around Quality and Reliability"
          />
          <div className="about__text flow">
            <p>
              P&amp;P Roofing was started in Coimbatore in 2018 as a pioneer in Roofing sheet manufacturing under
              the name Ayya Industries.
            </p>
            <p>Our mission is to provide top-quality roofing services and products at fair prices.</p>
          </div>
          <Button to="/about" variant="outline" className="about__cta">
            Read More
          </Button>
        </Reveal>

        <Reveal className="about__media" delay={0.1}>
          <figure className="about__figure">
            <img
              src={ppglCoilImg}
              alt="Red pre-painted steel coils stacked in a factory"
              width="410"
              height="270"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about__badge">Since 2018</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutPreview
