/**
 * P&P Roofing product catalogue.
 *
 * Every value below comes from the existing website (pandproofing.in) product
 * pages. Nothing is invented. A product gets a specification table ONLY when the
 * live site publishes verified specifications for it (`specs` is empty otherwise).
 *
 * Images are the original local assets, imported with their original filenames.
 */
import airVentilatorImg from '../assets/images/air-ventilator.jpg'
import deckingImg from '../assets/images/deckig-product6.jpg'
import puSandwichImg from '../assets/images/pg-product5.jpg'
import polycarbonateImg from '../assets/images/polycarbonate.jpg'
import ppglCoilImg from '../assets/images/ppgl-coil-img1.png'
import purlinImg from '../assets/images/purpil-product3.jpg'
import roofSheetImg from '../assets/images/roof-sheet.png'
import screwsImg from '../assets/images/screw-products8.jpg'

export const products = [
  {
    slug: 'roofing-sheets',
    name: 'Roofing Sheets',
    shortDescription:
      'Pre-painted steel roofing for the building and construction industry, supplied in a range of colours.',
    image: roofSheetImg,
    imageAlt: 'Red profiled roofing sheets installed on a pitched roof',
    imageSize: { width: 407, height: 268 },
    specs: [
      { label: 'Substrate (BGL and PPGL)', value: '55% Al, 43.5% Zn, 1.5% Si (ASTM A792M)' },
      { label: 'Tensile strength', value: '300 and 550 MPa' },
      { label: 'Coating mass', value: 'AZ 70 / AZ 150 / AZ 200' },
      { label: 'Total coated thickness (BGL)', value: '0.35 TCT to 0.60 TCT' },
      { label: 'Total coated thickness (PPGL)', value: '0.25 TCT to 0.60 TCT' },
      { label: 'Paint systems (PPGL only)', value: 'RMP, SMP, SDP' },
    ],
    features: [],
    applications: [],
  },
  {
    slug: 'air-ventilators',
    name: 'Air Ventilators',
    shortDescription:
      'Wind-driven ventilators that help reduce electricity use. Light and easy to install.',
    image: airVentilatorImg,
    imageAlt: 'Stainless steel turbine air ventilator',
    imageSize: { width: 410, height: 270 },
    specs: [],
    features: [
      'Available in different specifications and designs',
      'Sturdy and durable',
      'Efficient blade design',
      'Made from high-quality aluminium and GL materials',
      'Free replacement within 2 years for manufacturing defects',
      'Can be installed on asbestos, GI or aluminium roofs',
    ],
    applications: ['Factories', 'Warehouses', 'Houses'],
  },
  {
    slug: 'polycarbonate-sheets',
    name: 'Polycarbonate Sheets',
    shortDescription:
      'Impact-resistant polycarbonate sheets with UV protection and good insulation.',
    image: polycarbonateImg,
    imageAlt: 'Translucent polycarbonate roof panels on a steel frame',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'Multiwall thickness', value: '4 mm, 6 mm, 10 mm' },
      { label: 'Compact and embossed thickness', value: '1 mm, 1.25 mm, 1.5 mm, 2 mm' },
      { label: 'Colours', value: 'Brown, blue-green, white' },
    ],
    features: ['Impact resistant', 'Long life', 'UV resistant', 'Transparent'],
    applications: ['Domestic', 'Swimming pools', 'Warehouses', 'Partitions'],
  },
  {
    slug: 'ppgl-coils',
    name: 'PPGL Coils',
    shortDescription:
      'Galvalume coil in a range of colours and thicknesses, always in stock and supplied in standard packing.',
    image: ppglCoilImg,
    imageAlt: 'Red pre-painted steel coils stacked in a factory',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'Coating mass', value: 'AZ 70 and AZ 150 (Galvalume material only)' },
      { label: 'Total coated thickness (TCT)', value: '0.30, 0.35, 0.40, 0.45, 0.47, 0.50 mm' },
      {
        label: 'Colours',
        value:
          'Sky blue, Royal Blue, Nova blue, Pepsi Blue, Turquoise Blue, Torres blue, Capri Blue, Brick Red, Terracotta Red, Neon red, Orange, Caulfield Green, Mist Green, Reliance Green, Environment Green, Dura Green, Off White, Beige, Sandal, Violet, Purple, Grey, Steel Grey, Bare (Non-colour)',
      },
    ],
    features: [],
    applications: [],
  },
  {
    slug: 'purlins',
    name: 'Purlins',
    shortDescription:
      'Roll-formed structural C and Z purlins and girts for industrial buildings, garages and carports.',
    image: purlinImg,
    imageAlt: 'Steel truss and purlin framework against the sky',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'C purlin – web', value: '50 – 300 mm' },
      { label: 'C purlin – flange', value: '25 – 100 mm' },
      { label: 'C purlin – lip', value: '0 – 25 mm' },
      { label: 'C purlin – thickness', value: '1.2 – 3 mm' },
      { label: 'Z purlin – web', value: '120 – 300 mm' },
      { label: 'Z purlin – flange', value: '50 – 100 mm' },
      { label: 'Z purlin – lip', value: '15 – 25 mm' },
      { label: 'Z purlin – thickness', value: '1.6 – 3 mm' },
    ],
    features: [
      'Roll-formed to an accuracy of ±2 mm',
      'Web sizes from 50 mm to 300 mm',
      'Multi-punch systems: horizontal capsule, vertical capsule and round punch (10 – 24 mm)',
      'Available in HR and pre-galvanized form, with standard sizes ready for dispatch',
    ],
    applications: ['Industrial buildings', 'Garages', 'Carports'],
  },
  {
    slug: 'pu-sandwich-panels',
    name: 'PU Sandwich Panels',
    shortDescription:
      'Three-layer panels with a low-density PU core between PPGI/PPGL skins, for where rigidity and low weight matter.',
    image: puSandwichImg,
    imageAlt: 'Ribbed blue-grey metal sandwich panel surface',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'Top skin thickness', value: '0.40 – 0.50 mm' },
      { label: 'PU thickness', value: '30, 40, 50, 80, 100 mm' },
      { label: 'PU density', value: '40 kg/m³' },
    ],
    features: ['Thermal resistance', 'Acoustic insulation', 'Airtight design'],
    applications: ['Residential', 'Theaters', 'Malls', 'Cold storage', 'Air conditioned auditoriums'],
  },
  {
    slug: 'decking-sheets',
    name: 'Decking Sheets',
    shortDescription:
      'Roll-formed floor decking for multistorey buildings, supporting faster floor laying.',
    image: deckingImg,
    imageAlt: 'Dark ribbed steel decking sheet profile',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'Total corrugation', value: '4 nos' },
      { label: 'Thickness', value: '0.8 – 1.5 mm' },
      { label: 'Material', value: 'Pregalvanised (GP)' },
      { label: 'Coating mass', value: '90, 120 GSM' },
    ],
    features: [
      'Non-fragile',
      'Greater span capability',
      'Greater loading capacity',
      'Excellent dimensional stability',
      'Weather proof',
      'Fast delivery',
    ],
    applications: [
      'Chemical plants',
      'High storey buildings',
      'Multiplexes',
      'Cement industry',
      'Office buildings',
    ],
  },
  {
    slug: 'roofing-screws',
    name: 'Roofing Screws',
    shortDescription:
      'Corrosion-resistant, epoxy-coated screws for roofing, cladding and liner sheets.',
    image: screwsImg,
    imageAlt: 'Close-up of steel roofing screws',
    imageSize: { width: 410, height: 270 },
    specs: [
      { label: 'Types', value: 'Corroshield and Patta screws' },
      { label: 'Sizes', value: '20, 25, 55, 100, 120, 150 mm' },
    ],
    features: ['Epoxy coated', 'Sea-shore version available'],
    applications: ['Roofing sheet', 'Cladding sheet', 'Liner sheet', 'Seashore applications'],
  },
]

export const getProductBySlug = (slug) => products.find((product) => product.slug === slug)

export const hasSpecs = (product) => product.specs.length > 0
