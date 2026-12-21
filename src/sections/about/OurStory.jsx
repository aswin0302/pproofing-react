import ppglCoilImg from '../../assets/images/ppgl-coil-img1.png'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './OurStory.css'

function OurStory() {
  return (
    <section className="section section--white" aria-labelledby="story-title">
      <div className="container story">
        <Reveal className="story__content">
          <SectionHeading id="story-title" eyebrow="Our Story" title="A Foundation Built on Quality" />
          <div className="story__text flow">
            <p>
              P&amp;P Roofing was started in Coimbatore in 2018 as a pioneer in roofing sheet manufacturing
              under the name Ayya Industries. Our focus is on quality roofing solutions, supported by
              continuous research and development.
            </p>
            <p>
              We offer a wide range of roofing products and patterns. We believe in customer satisfaction
              and go out of our way to make sure every customer receives an excellent service.
            </p>
          </div>
        </Reveal>

        <Reveal className="story__media" delay={0.1}>
          <figure className="story__figure">
            <img
              src={ppglCoilImg}
              alt="Red pre-painted steel coils stacked in a factory"
              width="410"
              height="270"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="story__badge">Established in 2018</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

export default OurStory
