import { MotionConfig } from 'framer-motion'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import { company } from '../data/navigation'
import { usePageMeta } from '../hooks/usePageMeta'
import ContactHero from '../sections/contact/ContactHero'
import ContactMain from '../sections/contact/ContactMain'
import MapSection from '../sections/contact/MapSection'

const PAGE_TITLE = 'Contact Us | P&P Roofing'
const PAGE_DESCRIPTION =
  'Contact P&P Roofing in Senthampalayam, Coimbatore for roofing product enquiries and requirements. Call +91 90030 19948 or email sales@pandproofing.in.'

function Contact() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION)

  return (
    // Respect prefers-reduced-motion for every scroll/hover animation below
    <MotionConfig reducedMotion="user">
      <ContactHero />
      <ContactMain />
      <MapSection />
      <CtaBand
        id="contact-cta-title"
        title="Ready to Discuss Your Roofing Requirements?"
        text="Speak to our team about your project and the roofing products you need."
      >
        <Button href={company.phone.href} size="lg">
          Call Now
        </Button>
      </CtaBand>
    </MotionConfig>
  )
}

export default Contact
