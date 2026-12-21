import { Link } from 'react-router-dom'

/**
 * Reusable button styled by the global `.btn` classes.
 * Renders a router <Link> when `to` is given, an <a> when `href` is given,
 * and a <button> otherwise.
 *
 * variant: 'primary' (green, navy text) | 'secondary' | 'outline'
 * size:    'sm' | 'md' | 'lg'
 */
function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}

export default Button
