import { useRef, useState } from 'react'
import { products } from '../../data/products'
import { company } from '../../data/navigation'
import './EnquiryForm.css'

const INITIAL = { name: '', email: '', phone: '', product: '', subject: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'

  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address, such as name@example.com.'

  const phone = values.phone.trim()
  const digits = phone.replace(/\D/g, '')
  if (!phone) errors.phone = 'Please enter your phone number.'
  else if (!/^[+\d][\d\s()-]*$/.test(phone) || digits.length < 10 || digits.length > 13)
    errors.phone = 'Please enter a valid phone number (10 to 13 digits).'

  if (!values.message.trim()) errors.message = 'Please tell us about your requirements.'
  return errors
}

function FieldError({ id, message }) {
  return message ? (
    <p className="form-field__error" id={`enquiry-${id}-error`}>
      {message}
    </p>
  ) : null
}

/**
 * Enquiry form with accessible labels and client-side validation.
 *
 * SUBMISSION IS NOT CONNECTED: the project has no backend, email service or
 * form endpoint, and none has been invented. A valid form therefore does not
 * send anything, and says so. It offers a prefilled email as the working
 * alternative. To go live, replace `handleSubmit`'s valid branch with a call
 * to the chosen service (see the Contact page report).
 */
function EnquiryForm() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [validated, setValidated] = useState(false)
  const formRef = useRef(null)

  const update = (field) => (event) => {
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    setValidated(false)
    // Re-check a field that is already showing an error as the user fixes it
    if (errors[field]) {
      const fresh = validate(next)
      setErrors((current) => ({ ...current, [field]: fresh[field] }))
    }
  }

  const handleBlur = (field) => () => {
    if (field === 'name' || field === 'email' || field === 'phone' || field === 'message') {
      const fresh = validate(values)
      setErrors((current) => ({ ...current, [field]: fresh[field] }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setValidated(false)
      formRef.current?.elements[firstInvalid]?.focus()
      return
    }
    // No real submission exists, so nothing is sent and no success is claimed.
    setValidated(true)
  }

  const mailtoHref = () => {
    const productName = products.find((p) => p.slug === values.product)?.name
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      productName ? `Product: ${productName}` : '',
      '',
      values.message.trim(),
    ]
      .filter((line, index) => line || index === 4)
      .join('\n')
    const subject = values.subject.trim() || 'Product enquiry from the P&P Roofing website'
    return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const field = (id, error) => ({
    id: `enquiry-${id}`,
    name: id,
    value: values[id],
    onChange: update(id),
    onBlur: handleBlur(id),
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `enquiry-${id}-error` : undefined,
  })

  return (
    <form className="enquiry" ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby="enquiry-title">
      <h2 id="enquiry-title" className="enquiry__title">
        Send Us an Enquiry
      </h2>
      <p className="enquiry__intro">Fields marked with an asterisk (*) are required.</p>

      <div className="enquiry__grid">
        <div className="form-field">
          <label htmlFor="enquiry-name">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" required {...field('name', errors.name)} />
          <FieldError id="name" message={errors.name} />
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input type="email" autoComplete="email" required {...field('email', errors.email)} />
          <FieldError id="email" message={errors.email} />
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-phone">
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input type="tel" autoComplete="tel" inputMode="tel" required {...field('phone', errors.phone)} />
          <FieldError id="phone" message={errors.phone} />
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-product">Product Interested In</label>
          <select {...field('product')}>
            <option value="">Select a product</option>
            {products.map((product) => (
              <option key={product.slug} value={product.slug}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field form-field--wide">
          <label htmlFor="enquiry-subject">Subject</label>
          <input type="text" {...field('subject')} />
        </div>

        <div className="form-field form-field--wide">
          <label htmlFor="enquiry-message">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea rows="5" required {...field('message', errors.message)} />
          <FieldError id="message" message={errors.message} />
        </div>
      </div>

      <button type="submit" className="btn btn--primary btn--lg enquiry__submit">
        Submit Enquiry
      </button>

      <div className="enquiry__status" role="status" aria-live="polite">
        {validated && (
          <p className="enquiry__notice">
            Thank you for the details. Online enquiries are not switched on yet, so this message has{' '}
            <strong>not been sent</strong>. Please{' '}
            <a href={mailtoHref()}>send it by email</a> or call{' '}
            <a href={company.phone.href}>{company.phone.display}</a>.
          </p>
        )}
      </div>
    </form>
  )
}

export default EnquiryForm
