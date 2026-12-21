import { MotionConfig } from 'framer-motion'
import { usePageMeta } from '../hooks/usePageMeta'
import AboutCTA from '../sections/about/AboutCTA'
import AboutHero from '../sections/about/AboutHero'
import OurStory from '../sections/about/OurStory'
import Principles from '../sections/about/Principles'
import StatsBand from '../sections/about/StatsBand'
import SolutionsPreview from '../sections/about/SolutionsPreview'
import VisionMission from '../sections/about/VisionMission'

const PAGE_TITLE = 'About Us | P&P Roofing'
const PAGE_DESCRIPTION =
  'Learn about P&P Roofing, started in Coimbatore in 2018 under the name Ayya Industries. Roofing sheet manufacturing and roofing solutions focused on quality, customer satisfaction and fair prices.'

function About() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION)

  return (
    // Respect prefers-reduced-motion for every scroll/hover animation below
    <MotionConfig reducedMotion="user">
      <AboutHero />
      <OurStory />
      <StatsBand />
      <VisionMission />
      <Principles />
      <SolutionsPreview />
      <AboutCTA />
    </MotionConfig>
  )
}

export default About
