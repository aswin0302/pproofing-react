import { motion } from 'framer-motion'

/**
 * Subtle fade-up when an element scrolls into view (plays once).
 * Reduced-motion is handled by <MotionConfig reducedMotion="user"> higher up.
 */
function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
