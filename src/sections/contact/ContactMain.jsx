import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import ContactInfo from './ContactInfo'
import EnquiryForm from './EnquiryForm'
import './ContactMain.css'

function ContactMain() {
  return (
    <section className="section section--white" aria-labelledby="contact-details-title">
      <div className="container contact-main">
        <Reveal className="contact-main__info">
          <SectionHeading
            id="contact-details-title"
            eyebrow="Contact Details"
            title="Reach P&P Roofing"
            description="Call, email or visit us. We'll help you find the right roofing solution."
          />
          <ContactInfo />
        </Reveal>

        <Reveal className="contact-main__form" delay={0.1}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  )
}

export default ContactMain
