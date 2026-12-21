import { getProductDetail } from './productDetails'

// Single source of truth for primary navigation (Header, Footer).
// `footerLabel` overrides the label in the footer; `dropdown` marks the
// Products entry, whose sub-links come from data/products.js.
// Projects (/projects) and Gallery (/gallery) are intentionally left out of the
// navigation until genuine project photos and details are available. Their pages
// and routes still exist; add them back here to enable them.
export const navLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', dropdown: true },
  { label: 'Contact', footerLabel: 'Contact Us', to: '/contact' },
]

// Company details taken from the existing website (pandproofing.in).
export const company = {
  name: 'P&P Roofing',
  tagline: 'A Roof of Protection for Your Home',
  addressLines: ['No 477/3B1A, Balaji Industrial Estate,', 'Senthampalayam, Coimbatore - 641 107'],
  phone: { display: '+91 90030 19948', href: 'tel:+919003019948' },
  email: 'sales@pandproofing.in',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/pandproofingcoimbatore' },
    { label: 'Instagram', href: 'https://www.instagram.com/pandproofingcoimbatore/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@PPRoofing/featured' },
  ],
}

// Each product links to its own detail page (see data/productDetails.js);
// unknown slugs fall back to the Products listing.
export const getProductLink = (slug) => getProductDetail(slug)?.path ?? '/products'
