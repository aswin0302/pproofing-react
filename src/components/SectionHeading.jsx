import './SectionHeading.css'

/**
 * Eyebrow + title + optional intro, used at the top of every section.
 * `as` sets the heading level (keep one h1 per page; sections default to h2).
 * `light` is for dark (navy) sections.
 */
function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  light = false,
  className = '',
  id,
}) {
  const classes = [
    'section-heading',
    `section-heading--${align}`,
    light ? 'section-heading--light' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading id={id} className="section-heading__title">{title}</Heading>
      {description && <p className="section-heading__description text-lead">{description}</p>}
    </div>
  )
}

export default SectionHeading
