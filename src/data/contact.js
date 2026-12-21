import { company } from './navigation'

/** Single-line address and Google Maps URLs, built from the verified address in `company`. */
export const addressText = company.addressLines.join(' ')

const encodedAddress = encodeURIComponent(addressText)

// Google Maps search for the address (opens the Maps app on phones).
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`

// Address-based embed: no coordinates are invented, Google resolves the address.
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&z=15&output=embed`

// WhatsApp click-to-chat. The number is the verified company phone from
// data/navigation.js, so no separate number is maintained. wa.me needs digits
// only (country code, no "+").
const whatsappNumber = company.phone.href.replace(/\D/g, '')

export const buildWhatsAppUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

export const generalEnquiryMessage =
  "Hello P&P Roofing, I'm interested in your roofing products. Please share more details."

export const getProductEnquiryMessage = (productName) =>
  `Hello P&P Roofing, I'm interested in ${productName}. Please share more details.`
