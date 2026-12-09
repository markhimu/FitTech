// All site copy lives here. Text is taken from "FITTECH HOLDINGS LIMITED.docx".

export const company = {
  name: 'Fit Tech Holdings Ltd.',
  short: 'Fit Tech',
  tagline: 'Sourcing Beyond Boundaries',
  motto: 'Source. Assure. Deliver.',
  email: 'salekin@live.com',
  phone: '+880 1642-555550',
  phoneHref: 'tel:+8801642555550',
  whatsapp: 'https://wa.me/8801642555550',
  address: ['Millionaires House, House # 06 (2nd Floor)', 'Road # 12/B, Sector # 10', 'Uttara Model Town, Dhaka - 1230, Bangladesh'],
  mapQuery: 'Road 12/B, Sector 10, Uttara, Dhaka 1230, Bangladesh',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', mega: 'products' as const },
  {
    label: 'Services', to: '/product-development', children: [
      { label: 'Product Development', to: '/product-development', text: 'Proto to TOP, fit engineering, fabric library' },
      { label: 'Sourcing & Supply Chain', to: '/sourcing', text: 'Fabric, yarn and trims into Bangladesh' },
    ],
  },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Contact', to: '/contact' },
]

export const hubs = ['Dhaka', 'Gazipur', 'Narayanganj', 'Savar', 'Chattogram']

export const pillars = [
  {
    no: '01', title: 'Source', image: 'fabric-shelves',
    headline: 'Audited factories, matched to your price point',
    text: 'Direct access to audited knit, woven, denim, and sweater factories across Bangladesh, backed by local and regional mill sourcing matched to your target price point.',
  },
  {
    no: '02', title: 'Assure', image: 'floor-sewing',
    headline: 'Daily quality control on the factory floor',
    text: 'Daily floor-level quality control—from fabric GSM and colorfastness checks to fit/PP sample approvals, inline audits, and final AQL inspections.',
  },
  {
    no: '03', title: 'Deliver', image: 'port-ship',
    headline: 'On-time FOB, from Chattogram to your warehouse',
    text: 'Disciplined TNA (Time & Action) management, back-to-back L/C coordination, and transparent shipment tracking from Chittagong Port to your destination warehouse.',
  },
]

export const edge = [
  {
    icon: 'eye', title: 'Daily Floor-Level Presence',
    text: 'Our merchandisers and QA technicians operate directly inside partner units across Dhaka, Gazipur, Narayanganj, Savar, and Chattogram.',
  },
  {
    icon: 'ruler', title: 'Technical Fit & Construction Discipline',
    text: 'We resolve pattern grading, shrinkage, and fabric construction issues during proto and fit stages—preventing bulk rejections and costly air-freight delays.',
  },
  {
    icon: 'shield', title: 'Strict Compliance & Zero Subcontracting',
    text: 'Every order is placed exclusively in vetted, RSC/Accord-covered facilities with zero tolerance for unauthorized subcontracting.',
  },
  {
    icon: 'layers', title: 'Flexible Capacity & MOQs',
    text: 'Structured to support both agile capsule collections and high-volume core retail programs.',
  },
]

export const categories = [
  {
    slug: 'knitwear', title: 'Knitwear', image: 'cat-knit', alt: 'Folded cotton jersey T-shirts',
    text: 'Combed and carded jersey T-shirts, pique polos, hoodies, sweatshirts, French terry, interlock, rib basics, and enzyme/acid-washed fashion knits.',
    items: ['Jersey T-shirts', 'Pique polos', 'Hoodies & sweatshirts', 'French terry', 'Interlock & rib basics', 'Enzyme / acid-washed knits'],
  },
  {
    slug: 'wovens', title: 'Wovens', image: 'cat-woven', alt: 'Woven button-down shirts laid on a table',
    text: 'Casual and formal button-down shirts, poplin and twill blouses, dresses, piece-dyed chinos, cargo pants, and tailored trousers.',
    items: ['Button-down shirts', 'Poplin & twill blouses', 'Dresses', 'Piece-dyed chinos', 'Cargo pants', 'Tailored trousers'],
  },
  {
    slug: 'denim', title: 'Denim', image: 'cat-denim', alt: 'Close-up of blue denim twill',
    text: 'Rigid, comfort-stretch, and high-stretch denim jeans, jackets, overshirts, and skirts finished with laser, ozone, and low-impact EIM-scored washes.',
    items: ['Rigid & stretch jeans', 'Jackets', 'Overshirts', 'Skirts', 'Laser & ozone finishes', 'EIM-scored washes'],
  },
  {
    slug: 'sweaters', title: 'Sweaters & Flat Knits', image: 'cat-sweater', alt: 'Hand-finished knitted sweater',
    text: 'Fine-to-coarse gauge pullovers, cardigans, knitted polos, cable knits, and jacquards ranging from 3GG to 16GG in cotton, acrylic, viscose, and blended yarns.',
    items: ['Pullovers', 'Cardigans', 'Knitted polos', 'Cable knits', 'Jacquards', '3GG – 16GG'],
  },
  {
    slug: 'activewear', title: 'Activewear & Performance', image: 'cat-active', alt: 'Two women wearing performance activewear',
    text: 'Moisture-wicking tops, leggings, joggers, and technical polyester/spandex athletic wear built for durability and recovery.',
    items: ['Moisture-wicking tops', 'Leggings', 'Joggers', 'Poly / spandex athletic wear'],
  },
  {
    slug: 'kidswear', title: 'Kidswear', image: 'cat-kids', alt: 'Children’s clothing on display racks',
    text: 'CPSIA- and REACH-compliant apparel for infants, toddlers, and youth—manufactured under strict metal-detection and needle-policy controls.',
    items: ['Infants', 'Toddlers', 'Youth', 'CPSIA & REACH compliant', 'Metal detection', 'Needle policy'],
  },
]

export const about = {
  overview: [
    'Fit Tech Holdings Ltd. is a Dhaka-based apparel sourcing and buying house serving international fashion brands, importers, and retail groups. Operating inside the world’s second-largest apparel manufacturing hub, we act as your on-the-ground merchandising, technical, and quality assurance office in Bangladesh—giving you direct control over production without the fixed overhead of a local branch.',
    'Sourcing garments in South Asia requires far more than order placement; it demands daily accountability on the factory floor. From initial tech pack review, costing breakdowns, and lab-dip approvals to inline sewing checks and final shipment release, our teams manage every milestone across vetted factories in Dhaka, Gazipur, Narayanganj, Savar, and Chattogram.',
  ],
  mandate: 'To give global apparel buyers transparent, cost-competitive, and technically reliable sourcing in Bangladesh—delivering consistent garment quality and on-time shipments through compliant manufacturing partnerships.',
  ambition: 'To stand as South Asia’s most trusted apparel buying house, recognized by international retailers for technical fit accuracy, ethical supply chain governance, and dependable execution.',
  pillars: [
    {
      no: '01', title: 'People', image: 'floor-line',
      text: 'Ethical sourcing begins with protecting the workforce behind every garment. Across our Dhaka office and partner factories, we enforce strict adherence to building safety, fair wage payment, legal working hours, and worker welfare standards.',
    },
    {
      no: '02', title: 'Planet', image: 'cotton-field',
      text: 'We help brands lower the environmental footprint of their collections by prioritizing certified raw materials (CMiA, GOTS, GRS, BCI), water-saving washing processes, and partner facilities actively reducing energy and water consumption.',
    },
    {
      no: '03', title: 'Product', image: 'fabric-swatches',
      text: 'Commercial success relies on getting the garment right before bulk cutting begins. Through proactive fabric R&D, precise pattern and fit approvals, and disciplined inline quality control, we turn buyer tech packs into consistent, retail-ready shipments.',
    },
  ],
}

// The order workflow, assembled from the milestones named across the document.
export const process = [
  { title: 'Tech pack & costing', text: 'Tech pack review, costing breakdown and factory matching to your target FOB.' },
  { title: 'Lab dips & proto', text: 'Fabric booking, lab-dip approvals and the first proto sample.' },
  { title: 'Fit & PP approval', text: 'Pattern grading, shrinkage allowances, size-set and Pre-Production samples.' },
  { title: 'Bulk & inline QC', text: 'Daily inline sewing checks and audits inside the partner unit.' },
  { title: 'Final AQL', text: 'Final AQL inspection and Top-of-Production approval before release.' },
  { title: 'Shipment', text: 'Back-to-back L/C, export docs and tracking from Chattogram Port.' },
]

export const development = {
  intro: 'At Fit Tech Holdings Ltd., our technical and merchandising specialists bridge the gap between your brand’s design team and the factory floor. We translate seasonal tech packs and mood boards into commercially viable, production-ready garments built to hit your target FOB price without compromising on hand-feel or construction.',
  blocks: [
    {
      title: 'Prototyping & Technical Fit Engineering', image: 'dev-sketches',
      text: 'Working directly with your product developers, we manage the full sampling critical path—from proto, fit, and size-set samples to Pre-Production (PP) and Top-of-Production (TOP) approvals. Our technicians refine pattern grading, seam construction, and shrinkage allowances before bulk fabric cutting begins.',
    },
    {
      title: 'Market & Material Intelligence', image: 'dev-team',
      text: 'We track global retail shifts, fabric innovations, and seasonal color directions across key Western markets, providing your buying team with commercial fabric options, trim alternatives, and cost-engineering solutions ahead of each buying cycle.',
    },
    {
      title: 'Curated Fabric & Trim Library', image: 'fabric-studio',
      text: 'We maintain a seasonally updated sourcing library of knits, wovens, denim, yarns, and trims from leading Bangladeshi and regional mills—curated for physical testing performance, certified sustainability, and fast mill turnaround.',
    },
  ],
  samples: [
    { code: 'Proto', name: 'Proto sample', text: 'First interpretation of your tech pack and mood board.' },
    { code: 'Fit', name: 'Fit sample', text: 'Pattern, grading and construction corrected on the body.' },
    { code: 'Size set', name: 'Size-set sample', text: 'Every size checked against the graded spec.' },
    { code: 'PP', name: 'Pre-Production', text: 'Bulk fabric and trims, signed off before cutting.' },
    { code: 'TOP', name: 'Top of Production', text: 'Pulled from the line to confirm bulk matches PP.' },
  ],
}

export const sourcing = {
  intro: 'Our supply chain and merchandising teams manage end-to-end sourcing of fabrics, yarns, trims, and export packaging to keep bulk garment production in Bangladesh running on schedule. Headquartered in Dhaka, we coordinate both local mill bookings and nominated offshore fabric imports—verifying GSM, colorfastness, shrinkage, and Transaction Certificates (TCs) before materials enter the cutting room.',
  origins: [
    {
      flags: ['bd'], region: 'Bangladesh', label: 'Local mills',
      text: 'Single jersey, pique, fleece, French terry, rib, interlock, denim, twill, canvas, and sweater yarns—offering rapid mill-to-factory turnaround and seamless Back-to-Back L/C execution.',
    },
    {
      flags: ['cn', 'in', 'tw', 'tr'], region: 'China, India, Taiwan & Turkey', label: 'Imported inputs',
      text: 'Specialty woven shirtings, bottom-weight fabrics, synthetic performance blends, novelty knits, and specialized sweater yarns imported into Bangladesh for local cut-and-sew production.',
    },
  ],
  materials: [
    { title: 'Cotton & Bast Fibers', image: 'cotton-boll', text: 'Combed and carded cotton, organic cotton, CMiA (Cotton made in Africa), BCI cotton, linen, and cotton-linen blends.' },
    { title: 'Synthetics & Stretch Blends', image: 'mill-spinning', text: 'Polyester, recycled polyester (rPET), nylon, spandex/elastane, bengaline, and technical fleece blends.' },
    { title: 'Cellulosic Fibers', image: 'yarn-spools', text: 'Viscose, modal, lyocell, and certified sustainable wood-pulp fibers.' },
    { title: 'Trims & Export Packaging', image: 'thread-wall', text: 'Woven and printed labels, hangtags, YKK and nominated zippers, buttons, eyelets, drawcords, elastics, polybags, and export-grade corrugated cartons.' },
  ],
  traceability: [
    { title: 'Sustainable Cotton', items: ['CMiA (Cotton made in Africa)', 'BCI (Better Cotton)', 'GOTS', 'OCS'] },
    { title: 'Recycled Fibers', items: ['GRS (Global Recycled Standard)', 'RCS (Recycled Claim Standard)'] },
    { title: 'Responsible Cellulosics & Packaging', items: ['FSC (Forest Stewardship Council)', 'LENZING™ ECOVERO™', 'TENCEL™', 'LivaEco™'] },
    { title: 'Chemical & Product Safety', items: ['ZDHC MRSL compliance', 'OEKO-TEX® Standard 100'] },
  ],
  // min / max days, used to draw the lead-time bars
  leadTimes: [
    { flags: ['bd'], route: 'Local Sourcing (Bangladesh)', min: 7, max: 21, note: 'Mill-to-factory delivery for core knits, denim, and local trims.' },
    { flags: ['in'], route: 'Nearshore Imports (India)', min: 10, max: 14, note: 'Transit via Benapole land port or sea freight to Dhaka/Chattogram.' },
    { flags: ['cn', 'tw', 'tr'], route: 'Offshore Imports (China, Taiwan & Turkey)', min: 14, max: 45, note: 'Via Chattogram Port, depending on fabric construction, lab-dip approvals, and vessel schedules.' },
  ],
  sustainable: 'We assist global buyers in meeting seasonal sustainability targets within Bangladesh’s manufacturing ecosystem by prioritizing CMiA, organic cotton, recycled polyester, water-efficient dyeing, and partner washing plants equipped with ozone, laser, and EIM-scored low-impact washing technologies.',
}

export const sustainability = {
  intro: 'At Fit Tech Holdings Ltd., our sustainability commitment is built on accountability across the manufacturing network we select and manage. As a Dhaka-based buying house, we do not own factories—instead, we use our sourcing leverage and floor-level compliance oversight to place orders exclusively with audited, responsible Bangladeshi manufacturers that protect workers and actively reduce resource consumption.',
  commitment: [
    { icon: 'shield', title: 'Safe & Ethical Workplaces', text: 'Mandatory onboarding and ongoing verification for structural, fire, electrical, and boiler safety under International Accord / RSC frameworks, alongside fair wages and legal working hours.' },
    { icon: 'bolt', title: 'Resource-Efficient Manufacturing', text: 'Prioritizing Bangladeshi units investing in renewable energy, water recycling, and modern energy-saving machinery.' },
    { icon: 'leaf', title: 'Certified & Traceable Inputs', text: 'Guiding global buyers toward verified lower-impact materials—including CMiA (Cotton made in Africa), organic cotton, recycled polyester, and responsible cellulosic.' },
  ],
  planet: [
    { icon: 'sun', title: 'Clean Energy & Decarbonization', text: 'Prioritizing LEED-certified green factories and units utilizing rooftop solar power to reduce grid and fossil-fuel dependency.' },
    { icon: 'bolt', title: 'Energy-Efficient Production Floors', text: 'Favoring facilities equipped with servo-motor sewing machines, 100% LED lighting, compressed-air leak management, and energy-efficient ventilation.' },
    { icon: 'drop', title: 'Water Stewardship & ETP Operations', text: 'Working strictly with dyeing and washing units operating fully functional biological/chemical Effluent Treatment Plants (ETPs), rainwater harvesting systems, and water-saving ozone, laser, and EIM-scored washing technologies.' },
    { icon: 'flask', title: 'Chemical Management', text: 'Enforcing ZDHC (Zero Discharge of Hazardous Chemicals) compliance and strict Restricted Substance List (RSL) testing across partner mills and laundries.' },
  ],
  people: [
    { title: 'Zero Tolerance for Exploitation', text: 'Strict prohibition of forced labor, child labor, unauthorized subcontracting, harassment, and workplace discrimination.' },
    { title: 'Structural, Fire, Electrical & Boiler Safety', text: 'Sourcing from factories covered under the International Accord (Bangladesh Safety Agreement) and inspected by the RMG Sustainability Council (RSC)—verifying active Corrective Action Plan (CAP) remediation, joint Occupational Safety & Health (OSH) committees, and independent worker complaint mechanisms.' },
    { title: 'Women’s Empowerment & Inclusion', text: 'Supporting factories that promote women into supervisory and leadership roles, maintain transparent grievance channels, and encourage inclusive hiring for differently-abled workers.' },
    { title: 'Fair Wages & Legal Compliance', text: 'Verifying timely wage disbursement, overtime limits, and full statutory benefits under the Bangladesh Labour Act.' },
  ],
  standards: [
    { title: 'Building, Fire & Workplace Safety', items: ['International Accord', 'RSC (RMG Sustainability Council)'] },
    { title: 'Social & Ethical Audits', items: ['BSCI (amfori)', 'SMETA (Sedex)', 'WRAP', 'SLCP'] },
    { title: 'Sustainable Cotton & Fibers', items: ['CMiA', 'BCI (Better Cotton)', 'GOTS', 'OCS', 'GRS', 'RCS'] },
    { title: 'Responsible Cellulosics & Packaging', items: ['FSC', 'LENZING™ ECOVERO™', 'TENCEL™', 'LivaEco™'] },
    { title: 'Environmental & Chemical Standards', items: ['HIGG FEM', 'ZDHC', 'OEKO-TEX® Standard 100'] },
  ],
}

// Short names for the scrolling standards strip
export const standardsStrip = ['Accord', 'RSC', 'amfori BSCI', 'SMETA', 'WRAP', 'SLCP', 'GOTS', 'OCS', 'GRS', 'RCS', 'CMiA', 'Better Cotton', 'FSC', 'OEKO-TEX®', 'ZDHC', 'Higg FEM', 'TENCEL™', 'ECOVERO™']
