import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Reveal from '../../components/Reveal'
import { getPublishedStats } from '../../data/stats'
import './StatsBand.css'

/** Counts up once when scrolled into view; shows the final value at once for reduced motion. */
function CountUp({ value, from = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : from)

  useEffect(() => {
    if (reduce) return undefined
    if (!inView) return undefined
    const controls = animate(from, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduce, value, from])

  const shown = reduce ? value : display
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  )
}

function StatsBand() {
  const stats = getPublishedStats()
  if (stats.length === 0) return null

  return (
    <section className="stats section--white" aria-label="P&P Roofing at a glance">
      <div className="container">
        <Reveal>
          <ul className={`stats__list stats__list--${stats.length}`} role="list">
            {stats.map(({ id, value, from, suffix, label, note }) => (
              <li key={id} className="stats__item">
                <p className="stats__value">
                  <CountUp value={value} from={from} suffix={suffix} />
                </p>
                <p className="stats__label">{label}</p>
                {note && <p className="stats__note">{note}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default StatsBand
