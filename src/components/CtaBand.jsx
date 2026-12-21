import Reveal from './Reveal'
import './CtaBand.css'

/**
 * Closing call-to-action band on Deep Navy.
 * `children` holds the action buttons. `id` labels the section for screen readers.
 */
function CtaBand({ id, eyebrow, title, text, children }) {
  return (
    <section className="section section--dark cta-band" aria-labelledby={id}>
      <div className="container">
        <Reveal className="cta-band__inner">
          <div className="cta-band__copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id={id}>{title}</h2>
            <p className="text-lead">{text}</p>
          </div>
          <div className="cta-band__actions">{children}</div>
        </Reveal>
      </div>
    </section>
  )
}

export default CtaBand
