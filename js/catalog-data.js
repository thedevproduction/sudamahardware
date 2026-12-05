/**
 * Sudama Hardware — Expandable Product Catalog Data
 *
 * HOW TO ADD A NEW CATALOG CATEGORY:
 * Copy any object below inside `window.SUDAMA_CATALOG` and update its
 * `id`, `index`, `title`, `kicker`, `description`, `image`, `alt`, and `items`.
 * The Products page (`products.html`) automatically generates the filter button,
 * search indexing, subcategory chips, and WhatsApp enquiry links.
 */

window.SUDAMA_CATALOG = [
  {
    id: 'hardware-plumbing',
    index: '01',
    kicker: 'Foundational Supplies',
    title: 'Hardware & Plumbing',
    description:
      'Essential hardware products, plumbing accessories, pipes, fittings and everyday construction requirements for residential and commercial builds.',
    image: './assets/images/cat-hardware-plumbing.webp',
    alt: 'Precision brass hardware tools, fittings, and construction supplies',
    width: 1200,
    height: 798,
    items: [
      'CPVC & UPVC Pipes & Fittings',
      'GI Pipes, Elbows & Tees',
      'Brass Ball Valves & Gate Valves',
      'Pipe Clamps, Traps & Connectors',
      'Door Hinges, Aldrops & Locks',
      'Plumbing Sealants & Solvent Cements',
    ],
  },
  {
    id: 'sanitaryware',
    index: '02',
    kicker: 'Architectural Ceramics',
    title: 'Sanitaryware',
    description:
      'Discover sanitaryware solutions that bring comfort, functionality and elegance to your bathrooms and utility spaces.',
    image: './assets/images/cat-sanitaryware.webp',
    alt: 'Modern white ceramic washbasin and sanitaryware showroom display',
    width: 1200,
    height: 800,
    items: [
      'Countertop & Vessel Washbasins',
      'Wall-Hung & One-Piece Water Closets',
      'Pedestal & Half-Pedestal Basins',
      'Concealed & External Flush Cisterns',
      'Ceramic Urinals & Partitions',
      'Utility & Kitchen Sinks',
    ],
  },
  {
    id: 'bathroom-fittings',
    index: '03',
    kicker: 'Faucets, Showers & Bathware',
    title: 'Bathroom Fittings',
    description:
      'Upgrade your bathroom with stylish and functional faucets, showers, taps and bathroom accessories designed for daily reliability.',
    image: './assets/images/cat-bathroom-fittings.webp',
    alt: 'Sleek chrome bathroom mixer faucet and modern basin fittings',
    width: 1200,
    height: 1800,
    items: [
      'Single-Lever Basin Mixers & Pillar Taps',
      'Overhead Rain Showers & Hand Showers',
      'Wall Mixers & Concealed Diverters',
      'Angle Valves & Health Faucets',
      'Bib Cocks & Sink Mixers',
      'Towel Rails, Robe Hooks & Soap Dishes',
    ],
  },
  {
    id: 'acrylic-paints',
    index: '04',
    kicker: 'Interior & Exterior Finishes',
    title: 'Acrylic Paints',
    description:
      'Explore acrylic paint solutions for enhancing, protecting and refreshing interior and exterior residential or project spaces.',
    image: './assets/images/cat-acrylic-paints.webp',
    alt: 'Rich matte acrylic painted interior wall finish and modern living space',
    width: 1200,
    height: 675,
    items: [
      'Interior Acrylic Emulsion Paints',
      'Exterior Weather-Shield Wall Paints',
      'Wall Primers & Acrylic Wall Putty',
      'Wood & Metal Enamel Coatings',
      'Waterproofing Primers & Coatings',
      'Paint Rollers, Brushes & Masking Tapes',
    ],
  },
  {
    id: 'electrical-supplies',
    index: '05',
    kicker: 'Wiring, Switching & Protection',
    title: 'Electrical Supplies',
    description:
      'Electrical essentials and supplies for safe home wiring, modular switching, circuit protection, and project requirements.',
    image: './assets/images/cat-electrical.webp',
    alt: 'Modern modular electrical switches, insulated copper cables, and circuit breakers',
    width: 1200,
    height: 896,
    items: [
      'Modular Switches, Sockets & Plates',
      'Flame-Retardant Copper Wires & Cables',
      'MCBs, RCCBs & Distribution Boards',
      'PVC Conduits, Bends & Junction Boxes',
      'LED Panel Lights & Batten Fixtures',
      'Extension Cords, Plugs & Accessories',
    ],
  },
  {
    id: 'water-pumps',
    index: '06',
    kicker: 'Water Flow & Pressure Systems',
    title: 'Water Pumps & Accessories',
    description:
      'Explore water pumps and related products tailored for household water transfer, overhead filling, and steady pressure management.',
    image: './assets/images/cat-water-pumps.webp',
    alt: 'Domestic water pump unit, pressure gauge, and plumbing pipe manifold',
    width: 1200,
    height: 801,
    items: [
      'Domestic Centrifugal Monoblock Pumps',
      'Automatic Pressure Booster Pumps',
      'Submersible & Openwell Pumps',
      'Automatic Tank Water Level Controllers',
      'Foot Valves, Non-Return Valves & Unions',
      'Suction & Delivery Hoses',
    ],
  },
  {
    id: 'tools-fasteners',
    index: '07',
    kicker: 'Workshop & Site Essentials',
    title: 'Tools, Fasteners & Site Hardware',
    description:
      'Hand tools, measuring instruments, fasteners, and everyday hardware essentials for technicians, contractors, and home maintenance.',
    image: './assets/images/cat-tools-fasteners.webp',
    alt: 'Organized chrome spanners, wrenches, and hand tools in a deep navy workshop',
    width: 1200,
    height: 800,
    items: [
      'Pipe Wrenches, Spanners & Pliers',
      'Screwdrivers, Hammers & Chisels',
      'Measuring Tapes, Spirit Levels & Calipers',
      'Screws, Wall Plugs, Bolts & Anchors',
      'Cutting Blades, Drill Bits & Abrasives',
      'Silicone Sealants & Waterproof Tapes',
    ],
  },
  {
    id: 'drainage-storage',
    index: '08',
    kicker: 'Water Management & Piping',
    title: 'Water Storage & Drainage Solutions',
    description:
      'Complete plumbing accessories for hygienic overhead water storage, bathroom floor drainage, and long-lasting SWR piping lines.',
    image: './assets/images/showcase-sanitary-suite.webp',
    alt: 'Contemporary bathroom installation with coordinated sanitaryware and drainage fittings',
    width: 1200,
    height: 1944,
    items: [
      'SWR Drainage Pipes & Bends',
      'Stainless Steel Floor Drains & Gratings',
      'Nahani Traps & Bottle Traps',
      'Tank Nipples, Float Valves & Overflow Fittings',
      'Manhole & Inspection Covers',
      'PTFE Thread Seal Tapes & Gaskets',
    ],
  },
];
