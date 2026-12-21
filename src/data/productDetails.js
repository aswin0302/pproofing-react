/**
 * Content for the individual product detail pages.
 *
 * Source: the official product pages on https://pandproofing.in/ (read in full).
 * Wording is lightly edited for grammar and readability only. Published values and
 * units are kept exactly. Where the source had an error or a comparative/superlative
 * claim that cannot be verified ("leading manufacturer", "market leaders",
 * "superior to competitors", "better than concrete", "fire resistant"), it has been
 * left out. See the notes next to each product.
 *
 * Shape of each entry
 *   slug          matches the product in src/data/products.js (images, card data)
 *   path          public URL of the detail page
 *   intro         short hero introduction
 *   description   overview paragraphs
 *   features      [{ title, text? }]         (omitted when the source has none)
 *   specs         { columns, rows }          (omitted when the source has none)
 *   colours       string[]                   (optional colour list)
 *   applications  string[]                   (omitted when the source has none)
 *   related       three product slugs
 *   seo           { title, description }
 */
export const productDetails = [
  {
    slug: 'roofing-sheets',
    path: '/roofing-sheets',
    intro:
      'Pre-painted steel roofing for the building and construction industry, made for the tropical climates of South Asia.',
    description: [
      'P&P roofing is a pre-painted steel product for the building and construction industry. It is intended for the tropical climates of South Asia, capable of withstanding extreme environmental conditions, ultra-violet radiation and humidity, and gives long-lasting, smart-looking buildings.',
      'It is typically supplied in a range of standard colours, with the possibility of an exclusive colour.',
    ],
    features: [
      {
        title: 'Colour Retention',
        text: 'The paint system uses RMP, SMP or super durable polyester resins with inorganic pigments that do not break down easily, even under severe UV radiation, helping to resist colour fading.',
      },
      {
        title: 'Paint Adhesion',
        text: 'The coating is formulated to resist cracking and peeling during roll forming and in use.',
      },
      {
        title: 'Colour and Profile Choices',
        text: 'The wide range of colours in the standard P&P roofing range gives building designers and owners more creative freedom.',
      },
      {
        title: 'Thermally Efficient',
        text: 'Roofing made from P&P roofing can assist in controlling the amount of heat entering your building.',
      },
      {
        title: 'Strong and Durable',
        text: 'A corrosion-resistant steel base and a baked-on paint finish that resists chipping, peeling and cracking.',
      },
    ],
    specs: {
      columns: ['Detail', 'Bare Zinc Aluminium (BGL)', 'Colour Coated Zinc Aluminium (PPGL)'],
      rows: [
        ['Substrate', '55% Al, 43.5% Zn, 1.5% Si as per ASTM A792M', '55% Al, 43.5% Zn, 1.5% Si as per ASTM A792M'],
        ['Tensile strength', '300 and 550 MPa', '300 and 550 MPa'],
        ['Coating mass', 'AZ 70, AZ 150, AZ 200', 'AZ 70, AZ 150, AZ 200'],
        ['Total coated', '0.35 TCT to 0.60 TCT', '0.25 TCT to 0.60 TCT'],
        [
          'Paint',
          'NA',
          'Regular modified polyester system (RMP), Silicon modified polyester system (SMP), Super Durable Polyester (SDP)',
        ],
      ],
    },
    colours: [
      'Skyblue',
      'Golden Yellow',
      'Orange',
      'Neon Red',
      'Violet',
      'Royal Blue',
      'Aqua',
      'Slate Grey',
      'Graphite Grey',
      'Off White',
      'Sandal',
      'Brick Red',
      'Purple',
      'Tauras Blue',
      'Mist Green',
      'Reliance Green',
      'Caulifield Green',
      'Chocolate Brown',
    ],
    applications: [],
    related: ['ppgl-coils', 'polycarbonate-sheets', 'roofing-screws'],
    seo: {
      title: 'Roofing Sheets | P&P Roofing',
      description:
        'Pre-painted steel roofing sheets from P&P Roofing, Coimbatore. See the features, specifications and available colours, and request a quote.',
    },
  },
  {
    slug: 'air-ventilators',
    path: '/air-ventilators',
    intro:
      'Wind-driven air ventilators that generate fresh air indoors round the clock while greatly reducing the use of electricity.',
    description: [
      'P&P Ventilator manufactures and supplies air ventilators made from high-grade raw materials. An air ventilator is a device used for generating fresh air indoors, round the clock. These ventilators are applicable to various industrial uses, where they help increase work ability and production.',
      'The ventilator has a quality design and efficient blades that keep it light in weight. It works through natural wind movement, so the use of electricity is greatly reduced. It is easy to install on different types of roofs, and the vent design helps prevent rainwater from entering. Customized specifications are welcome, so the ventilators can be designed to suit different applications, and they are offered at cost-effective prices.',
    ],
    features: [
      { title: 'Available in different specifications and designs' },
      { title: 'Sturdy and durable' },
      { title: 'Efficient blade design for generating proper airflow' },
      { title: 'Made with high-quality aluminium and GL materials' },
      { title: 'Free replacement within 2 years for manufacturing defects' },
      { title: 'Can be installed on asbestos, GI or aluminium roofs' },
    ],
    applications: ['Factories', 'Warehouses', 'Houses'],
    related: ['roofing-sheets', 'polycarbonate-sheets', 'roofing-screws'],
    seo: {
      title: 'Air Ventilators | P&P Roofing',
      description:
        'Wind-driven air ventilators from P&P Roofing, Coimbatore, for factories, warehouses and houses. See the features and request a quote.',
    },
  },
  {
    slug: 'polycarbonate-sheets',
    path: '/polycarbonate-sheets',
    intro:
      'Durable, impact-resistant polycarbonate sheets with good insulation properties and UV protection, for homes and factories.',
    description: [
      'Polycarbonate sheets are made of polycarbonate polymer, which is durable, impact-resistant and heat-resistant. With good insulation properties and UV protection, these sheets are well suited to homes and factories.',
      'The sheets are available in different colours such as brown, blue green and white. They allow more light, making them suitable for sky-lighting.',
    ],
    features: [
      { title: 'Resistant to impact damage' },
      { title: 'Long life' },
      { title: 'UV resistant' },
      { title: 'Transparent' },
    ],
    specs: {
      columns: ['Specification', 'Details'],
      rows: [
        ['Colours', 'Brown, Blue Green, White'],
        ['Multiwall sheets', '4 mm, 6 mm, 10 mm'],
        ['Compact & embossed sheets', '1 mm, 1.25 mm, 1.5 mm, 2 mm'],
      ],
    },
    applications: ['Domestic', 'Swimming pools', 'Warehouses', 'Partitions'],
    related: ['roofing-sheets', 'air-ventilators', 'purlins'],
    seo: {
      title: 'Polycarbonate Sheets | P&P Roofing',
      description:
        'Polycarbonate sheets from P&P Roofing, Coimbatore, in multiwall, compact and embossed types. See the colours, thicknesses and applications, and request a quote.',
    },
  },
  {
    slug: 'ppgl-coils',
    path: '/ppgl-coils',
    intro: 'Pre-painted galvalume steel supplied in coil form, with stock always available.',
    description: [
      'P&P (Ayya Industries) also provides the material in coil form. All stock is always available immediately. The material comes in standard packing, and a large number of variants are available.',
    ],
    specs: {
      columns: ['Specification', 'Details'],
      rows: [
        ['Coating mass', 'AZ 70 & AZ 150 (Galvalume material only)'],
        ['TCT (Total coated thickness)', '0.30, 0.35, 0.40, 0.45, 0.47, 0.50 mm'],
      ],
    },
    colours: [
      'Sky blue',
      'Royal Blue',
      'Nova blue',
      'Pepsi Blue',
      'Turquoise Blue',
      'Torres blue',
      'Capri Blue',
      'Brick Red',
      'Terracotta Red',
      'Neon red',
      'Orange',
      'Caulfield Green',
      'Mist Green',
      'Reliance Green',
      'Environment Green',
      'Dura Green',
      'Off White',
      'Beige',
      'Sandal',
      'Violet',
      'Purple',
      'Grey',
      'Steel Grey',
      'Bare (Non-colour)',
    ],
    related: ['roofing-sheets', 'purlins', 'decking-sheets'],
    seo: {
      title: 'PPGL Coils | P&P Roofing',
      description:
        'PPGL (galvalume) coils from P&P Roofing, Coimbatore. See the available coating mass, thicknesses and colours, and request a quote.',
    },
  },
  {
    slug: 'purlins',
    path: '/purlin',
    intro:
      'Structural C and Z purlins and girts for industrial buildings, garages and carports, wherever strong, reliable steel framing is required.',
    description: [
      'P&P manufactures a complete range of structural C and Z purlins and girts for industrial buildings, garages and carports, and anywhere that strong, reliable steel framing is required.',
      'They are manufactured from high-quality galvanized steel and hot-rolled steel, as a fully integrated system that allows flexible design options.',
    ],
    features: [
      {
        title: 'Roll-Forming Accuracy',
        text: 'P&P purlins are manufactured with roll-forming systems that achieve an accuracy of (±2 mm), which removes the need for rework on site, so the building looks better and is built faster.',
      },
      {
        title: 'Wide Product Range',
        text: 'The range runs from 50 mm web to 300 mm web, giving architects and builders the freedom to build lightweight, long-lasting buildings with fewer resources.',
      },
      {
        title: 'Multi Punch Systems',
        text: 'Varied punches are possible: horizontal capsule punch, vertical capsule punch and round punch (10–24 mm).',
      },
      {
        title: 'Availability',
        text: 'Purlins are available in HR and pre-galvanized form. Standard sizes are available immediately for despatch.',
      },
    ],
    specs: {
      columns: ['Dimension', 'C Purlin', 'Z Purlin'],
      rows: [
        ['Web', '50 – 300 mm', '120 – 300 mm'],
        ['Flange', '25 – 100 mm', '50 – 100 mm'],
        ['Lip', '0 – 25 mm', '15 – 25 mm'],
        ['Thickness', '1.2 – 3 mm', '1.6 – 3 mm'],
      ],
    },
    applications: ['Industrial buildings', 'Garages', 'Carports'],
    related: ['roofing-sheets', 'decking-sheets', 'roofing-screws'],
    seo: {
      title: 'Purlins | P&P Roofing',
      description:
        'Structural C and Z purlins and girts from P&P Roofing, Coimbatore. See the available dimensions and features, and request a quote.',
    },
  },
  {
    slug: 'pu-sandwich-panels',
    path: '/pu-sandwich-panels',
    intro:
      'Three-layer panels with a low-density core and PPGI/PPGL skins, used where high structural rigidity and low weight are required.',
    description: [
      'A sandwich panel is any structure made of three layers: a low-density core and a thin skin layer of PPGI/PPGL bonded to each side. Sandwich panels are used in applications where a combination of high structural rigidity and low weight is required.',
      'PU sandwich panels have very low thermal conductivity, which helps keep the roof cool by preventing outside heat from getting in.',
    ],
    features: [
      {
        title: 'Thermal Resistance',
        text: 'Very low thermal conductivity makes it easier to maintain the temperature inside.',
      },
      {
        title: 'Acoustic Insulation',
        text: 'Acoustic insulation reduces the sound of rain droplets.',
      },
      {
        title: 'Airtight Design',
        text: 'The possibility of designing airtight structures can reduce the usage of air conditioners.',
      },
    ],
    specs: {
      columns: ['Specification', 'Details'],
      rows: [
        ['Top skin thickness', '0.40 – 0.50 mm'],
        ['PU thickness', '30, 40, 50, 80, 100 mm'],
        ['PU density', '40 kg/m³'],
      ],
    },
    applications: ['Residential', 'Theaters', 'Malls', 'Cold storage', 'Air conditioned auditoriums'],
    related: ['roofing-sheets', 'decking-sheets', 'purlins'],
    seo: {
      title: 'PU Sandwich Panels | P&P Roofing',
      description:
        'PU sandwich panels from P&P Roofing, Coimbatore. See the thicknesses, features and applications, and request a quote.',
    },
  },
  {
    slug: 'decking-sheets',
    path: '/decking-sheets',
    intro:
      'Roll-formed floor decking for multistorey buildings that helps lay floors faster and more economically.',
    description: [
      'P&P decking sheets are used for floor decks in multistorey buildings, to lay the floor faster and more economically. They support the concrete by providing a strong structural platform. They are roll-formed thinner sections, which means the cost is lower compared to traditional methods.',
      'Decking sheets can be supplied within 1 day from the date of order, since material is always available.',
    ],
    features: [
      { title: 'Non-fragile' },
      { title: 'Greater span capability' },
      { title: 'Greater loading capacity' },
      { title: 'Dimensional stability of these sheets is excellent' },
      { title: 'Excellent design' },
      { title: 'Has recyclable content' },
      { title: 'Uncluttered appearance' },
      { title: 'Fast delivery' },
      { title: 'Weather proof' },
      { title: 'Offers excellent insulation against electricity and heat' },
    ],
    specs: {
      columns: ['Specification', 'Details'],
      rows: [
        ['Total corrugation', '4 nos'],
        ['Thickness', '0.8 – 1.5 mm'],
        ['Material', 'Pregalvanised (GP)'],
        ['Coating mass', '90, 120 GSM'],
      ],
    },
    applications: ['Chemical plants', 'High storey buildings', 'Multiplexes', 'Cement industry', 'Office buildings'],
    related: ['purlins', 'pu-sandwich-panels', 'roofing-screws'],
    seo: {
      title: 'Decking Sheets | P&P Roofing',
      description:
        'Roll-formed floor decking sheets from P&P Roofing, Coimbatore, for multistorey buildings. See the specifications, features and applications, and request a quote.',
    },
  },
  {
    slug: 'roofing-screws',
    path: '/screws',
    intro:
      'Corrosion-resistant, epoxy-coated screws for roofing, cladding and liner sheets, including a version for sea-shore use.',
    description: [
      'Screws are designed to provide corrosion-resistant capabilities. P&P’s wide range of fasteners specialise in corrosion-resistant threading, especially for outdoor environments where the screws are exposed to the natural atmosphere.',
      'P&P deals in Corroshield and Patta screws. A special application screw for sea-shore use is also available. The screws are epoxy coated to withstand severe weather.',
    ],
    specs: {
      columns: ['Specification', 'Details'],
      rows: [
        ['Screw types', 'Corroshield and Patta'],
        ['Coating', 'Epoxy coated'],
        ['Sizes', '20 mm (3/4 inch), 25 mm (1 inch), 55 mm (2 inch), 100 mm, 120 mm, 150 mm'],
        ['Special application', 'Sea-shore screw also available'],
      ],
    },
    applications: ['Roofing sheet', 'Cladding sheet', 'Liner sheet', 'Seashore applications'],
    related: ['roofing-sheets', 'purlins', 'decking-sheets'],
    seo: {
      title: 'Roofing Screws | P&P Roofing',
      description:
        'Corrosion-resistant, epoxy-coated Corroshield and Patta screws from P&P Roofing, Coimbatore. See the sizes and applications, and request a quote.',
    },
  },
]

export const getProductDetail = (slug) => productDetails.find((detail) => detail.slug === slug)
