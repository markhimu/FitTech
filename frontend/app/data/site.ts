// All site copy lives here.
// Sources: "new/Fit Tech Holdings Profile 2026 D1.pdf" (company profile, takes priority),
// the collection decks in new/, and the earlier "FITTECH HOLDINGS LIMITED.docx".

export const company = {
  name: 'Fit Tech Holdings Ltd.',
  short: 'Fit Tech',
  tagline: 'Sourcing Beyond Boundaries',
  motto: 'Source. Assure. Deliver.',
  focus: 'Knitwear sourcing · design · manufacturing',
  contactPerson: 'Kazi Sirajus Salekin',
  email: 'salekin@fittechholdings.com',
  phone: '+880 1323-001133',
  phoneHref: 'tel:+8801323001133',
  whatsapp: 'https://wa.me/8801323001133',
  web: 'www.fittechholdings.com',
  address: ['Millionaires House, House 06 (2nd Floor)', 'Road 12/B, Sector 10, Uttara Model Town', 'Dhaka 1230, Bangladesh'],
  mapQuery: 'Road 12/B, Sector 10, Uttara, Dhaka 1230, Bangladesh',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', mega: 'products' as const },
  {
    label: 'Services', to: '/product-development', children: [
      { label: 'Design & Development', to: '/product-development', text: 'Trend insight, fabric development, sampling ahead of season' },
      { label: 'Sourcing & Supply Chain', to: '/sourcing', text: 'Yarn, fabric and trims into Bangladesh' },
    ],
  },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Contact', to: '/contact' },
]

export const hubs = ['Dhaka', 'Gazipur', 'Narayanganj', 'Savar', 'Chattogram']

// Home hero slides (the company motto)
export const pillars = [
  {
    no: '01', title: 'Source', image: 'hero-knit',
    headline: 'Jersey, fleece, rib and sweater programmes',
    text: 'Yarn, fabric, design and production brought together under one accountable partner.',
  },
  {
    no: '02', title: 'Assure', image: 'floor-sewing',
    headline: 'Checked for shrinkage, GSM and fastness',
    text: 'Shrinkage, GSM, colour fastness, pilling and measurements checked before shipment.',
  },
  {
    no: '03', title: 'Deliver', image: 'port-ship',
    headline: 'Planned backward from the ex-factory date',
    text: 'Calendars built backward from the ex-factory date, covering knitting, dyeing, cutting, sewing and finishing.',
  },
]

export const vision = 'To be a best-in-class, competitive and customer focused knitwear partner, continuously raising the standard of sourcing, design and manufacturing.'

export const mission = {
  summary: 'How we turn the vision into daily practice: five commitments that guide our daily work, from yarn and fabric research to early, open communication with every customer.',
  items: [
    { icon: 'flask', title: 'Innovate and excel', text: 'Improve through yarn and fabric research, industry knowledge and creativity.' },
    { icon: 'bolt', title: 'Exceed targets', text: 'Set, review and raise performance measures consistently.' },
    { icon: 'globe', title: 'Lead the market', text: 'Bring forward-thinking knit trends to our buyers.' },
    { icon: 'users', title: 'Ensure satisfaction', text: 'Communicate early and openly with every customer.' },
    { icon: 'shield', title: 'Mitigate risk', text: 'Prevent problems early and manage operational challenges.' },
  ],
}

// "Why partner with Fit Tech" (competitive advantages)
export const edge = [
  {
    icon: 'layers', title: 'Knit specialists',
    text: 'A team focused on knit fabric, fit and finish, across jersey, fleece, rib and sweater programmes.',
  },
  {
    icon: 'file', title: 'Competitive cost',
    text: 'Careful yarn and fabric costing on every style, with open costing you can follow line by line.',
  },
  {
    icon: 'bolt', title: 'Lean operations',
    text: 'Efficient, sustainable production-line management that keeps landed cost competitive without giving up quality.',
  },
  {
    icon: 'shield', title: 'Ethical compliance',
    text: 'Social, ethical and structural compliance as a condition of every order, never an afterthought.',
  },
]

// The three service pillars
export const servicePillars = [
  {
    no: '01', title: 'Design & development', image: 'studio-wall',
    text: 'Where trend research becomes sample-ready knitwear.',
    points: [
      { title: 'Trend insight', text: 'Global fashion direction translated into commercial knit styles.' },
      { title: 'Fabric development', text: 'Yarn, structure, weight, handfeel and finish built to the brief.' },
      { title: 'Sampling ahead of season', text: 'From concept sketch and tech pack to sealed sample.' },
    ],
  },
  {
    no: '02', title: 'Operational excellence', image: 'floor-line',
    text: 'The discipline that turns a good sample into a good season.',
    points: [
      { title: 'On-time delivery', text: 'Calendars built backward from the ex-factory date.' },
      { title: 'Best-value pricing', text: 'Open costing and lean manufacturing keep landed cost competitive.' },
      { title: 'Quality control', text: 'Shrinkage, GSM, colour fastness, pilling and measurements checked before shipment.' },
    ],
  },
  {
    no: '03', title: 'Sustainability', image: 'cotton-field',
    text: 'A sourcing discipline, planned into materials and processes from the first brief.',
    points: [
      { title: 'Responsible materials', text: 'Recycled fibres, low-impact dyes and certified inputs.' },
      { title: 'Organic cotton', text: 'GOTS-aligned organic cotton programmes on request.' },
      { title: 'Cleaner processing', text: 'Water, energy and chemical management in dyeing and finishing.' },
    ],
  },
]

// Service pillar 2, in full
export const operations = [
  { icon: 'clock', title: 'On-time delivery', text: 'Calendars built backward from the ex-factory date, covering knitting, dyeing, cutting, sewing and finishing.' },
  { icon: 'file', title: 'Best-value pricing', text: 'Open costing and lean manufacturing keep landed cost competitive without giving up quality.' },
  { icon: 'eye', title: 'Quality control', text: 'Checks on shrinkage, GSM, colour fastness, pilling and measurements before shipment.' },
  { icon: 'shield', title: 'Compliant factories', text: 'Production placed with factories that meet buyer social, environmental and safety standards.' },
]

export const categories = [
  {
    slug: 'tops', title: 'T-shirts & Polos', image: 'cat-tops', alt: 'Model wearing a printed cotton jersey T-shirt',
    text: 'Single jersey T-shirts from 120 to 220 GSM in regular, oversized and boxy fits, garment-washed and printed, plus piqué and textured knit polos.',
    items: ['Crew & V-neck T-shirts', 'Oversized & boxy fits', 'Garment-washed tees', 'Screen & discharge prints', 'Piqué polos', 'Open-collar knit polos'],
  },
  {
    slug: 'fleece', title: 'Sweatshirts & Hoodies', image: 'cat-sweats', alt: 'Blue tie-dye fleece hoodie',
    text: 'French terry and brushed fleece crew necks, hoodies, zip-throughs and matching sweat sets, finished with enzyme, acid, dip-dye and tie-dye washes.',
    items: ['Crew-neck sweatshirts', 'Pullover & zip hoodies', 'Sweat sets & joggers', 'French terry 220–350 GSM', 'Brushed fleece 240–400 GSM', 'Dip-dye & tie-dye washes'],
  },
  {
    slug: 'sweaters', title: 'Sweaters & Cardigans', image: 'cat-sweaters', alt: 'Striped knitted sweater on a hanger',
    text: 'Flat-knit pullovers, cardigans, cable knits and fair isle jumpers for men, women and kids, in cotton, acrylic and blended yarns.',
    items: ['Pullovers', 'Cardigans', 'Cable knits', 'Fair isle & jacquard', 'Kids 7GG knits', 'Cotton, acrylic & blends'],
  },
  {
    slug: 'bottoms', title: 'Shorts & Bottoms', image: 'cat-bottoms', alt: 'Light blue cotton shorts',
    text: 'Knit joggers and sweat shorts alongside cargo, chino and denim shorts and trousers in cotton twill, poly-cotton, linen blends and stretch denim.',
    items: ['Joggers & sweat shorts', 'Cargo shorts', 'Chino shorts', 'Denim shorts & jeans', 'Trousers', 'Leggings'],
  },
  {
    slug: 'womenswear', title: 'Womenswear', image: 'cat-women', alt: 'Model in a short-sleeved knit dress',
    text: 'Tops and tees, knit dresses, sweatshirts and hoodies, leggings and activewear, sweaters and cardigans, plus ladies denim and printed shirts.',
    items: ['Tops & tees', 'Knit dresses', 'Leggings & activewear', 'Sweaters & cardigans', 'Ladies denim', 'Printed viscose shirts'],
  },
  {
    slug: 'kidswear', title: 'Kids & Baby', image: 'cat-kids', alt: 'Girls’ blue dress with broderie hem',
    text: 'Bodysuits, rompers, tops and tees, leggings and joggers, sweat sets and schoolwear in soft single jersey, interlock and rib.',
    items: ['Bodysuits & rompers', 'Newborn sets', 'Tops & tees', 'Leggings & joggers', 'Sweat sets', 'Schoolwear'],
  },
]

// "Knit product ranges" from the profile
export const productRanges = [
  { title: 'Men', items: ['T-shirts', 'Polo shirts', 'Sweatshirts and hoodies', 'Joggers and shorts', 'Sweaters'] },
  { title: 'Women', items: ['Tops and tees', 'Knit dresses', 'Sweatshirts and hoodies', 'Leggings and activewear', 'Sweaters and cardigans'] },
  { title: 'Kids and baby', items: ['Bodysuits and rompers', 'Tops and tees', 'Leggings and joggers', 'Sweat sets', 'Schoolwear'] },
  { title: 'Specialist', items: ['Sleepwear and loungewear', 'Underwear', 'Sportswear', 'Knit workwear', 'Private label'] },
]

// "Core knit fabrics"
export const fabrics = [
  { name: 'Single jersey', gsm: '120–220', use: 'T-shirts, tops, babywear' },
  { name: 'Rib', gsm: '180–300', use: 'Fitted tops, trims, cuffs' },
  { name: 'Interlock', gsm: '180–300', use: 'Babywear, dresses' },
  { name: 'Piqué', gsm: '180–240', use: 'Polo shirts' },
  { name: 'French terry', gsm: '220–350', use: 'Sweatshirts, joggers' },
  { name: 'Brushed fleece', gsm: '240–400', use: 'Hoodies, winter sets' },
  { name: 'Waffle', gsm: '180–300', use: 'Loungewear, tops' },
]

// Product gallery from the profile (image = public/images name)
export const gallery = [
  { group: 'Kids', name: 'Bodysuits', comp: '100% cotton', image: 'g-bodysuits' },
  { group: 'Kids', name: 'Newborn baby romper set', comp: '94% cotton, 6% elastane', image: 'g-romper-set' },
  { group: 'Kids', name: 'Baby romper', comp: '75% cotton, 25% polyester', image: 'g-baby-romper' },
  { group: 'Kids', name: 'Floral top', comp: '95% cotton, 5% elastane', image: 'g-floral-top' },
  { group: 'Kids', name: 'Floral leggings', comp: '95% cotton, 5% elastane', image: 'g-floral-leggings' },
  { group: 'Kids', name: 'Jersey romper', comp: '95% cotton, 5% elastane', image: 'g-jersey-romper' },
  { group: 'Kids', name: 'Ruffle T-shirt', comp: '100% cotton', image: 'g-ruffle-tee' },
  { group: 'Kids', name: 'T-shirt with bow', comp: '49% cotton, 45% modal, 6% elastane', image: 'g-bow-tee' },
  { group: 'Kids', name: 'Printed T-shirt', comp: '100% cotton', image: 'g-tee' },
  { group: 'Kids', name: 'Knot T-shirt', comp: '100% cotton', image: 'g-knot-tee' },
  { group: 'Kids', name: 'Fleece wide leg', comp: '60% polyester, 35% cotton, 5% elastane', image: 'g-fleece-wide-leg' },
  { group: 'Kids', name: 'Top-stitching T-shirt', comp: '100% cotton', image: 'g-topstitch-tee' },
  { group: 'Kids', name: 'Stripe T-shirt', comp: '88% cotton, 8% polyester, 4% polyamide', image: 'g-stripe-tee' },
  { group: 'Kids', name: 'Oversize T-shirt', comp: '94% cotton, 6% elastane', image: 'g-oversize-tee' },
  { group: 'Kids', name: 'Interlock T-shirt', comp: '65% cotton, 35% polyester', image: 'g-interlock-tee' },
  { group: 'Kids', name: 'Camo barrel trouser', comp: '80% cotton, 20% polyester', image: 'g-camo-trouser' },
  { group: 'Kids', name: 'Pull-on jogger', comp: '80% cotton, 20% polyester', image: 'g-pull-on-jogger' },
  { group: 'Kids', name: 'Interlock Bermuda', comp: '65% cotton, 35% polyester', image: 'g-interlock-bermuda' },
  { group: 'Ladies', name: 'Soft fleece hoodie', comp: '75% polyester, 19% modal, 6% spandex', image: 'g-fleece-hoodie' },
  { group: 'Ladies', name: 'Zip sweat bomber', comp: '50% cotton, 50% polyester', image: 'g-zip-bomber' },
  { group: 'Ladies', name: 'Dry-fit top', comp: '90% polyester, 10% spandex', image: 'g-dryfit-top' },
  { group: 'Ladies', name: 'Cable cardigan', comp: '60% cotton, 40% acrylic', image: 'g-cable-cardigan' },
  { group: 'Ladies', name: 'Fair isle jumper', comp: '74% polyester, 17% acrylic, 9% nylon', image: 'g-fair-isle' },
  { group: 'Ladies', name: 'Crop sweater', comp: '70% acrylic, 27% nylon, 3% elastane', image: 'g-crop-sweater' },
]

// Seasonal development collections (from the decks in new/)
export const collections = [
  {
    title: 'Sun Washed Shores', label: 'Men’s summer knits', image: 'col-shores',
    text: 'Garment-washed cotton T-shirts, knitted polos, shorts, sweatshirts, hoodies and sweat sets.',
    items: ['T-shirts', 'Polos', 'Shorts', 'Hoodies', 'Sweat sets'],
  },
  {
    title: 'Palm Escape', label: 'Ladies’ summer collection', image: 'col-palm',
    text: '180–190 GSM cotton tees, polos, sweat and denim shorts, cropped sweatshirts, hoodies and sets.',
    items: ['Tees', 'Polos', 'Shorts', 'Sweatshirts', 'Sets'],
  },
  {
    title: 'Keep It Short', label: 'Men’s shorts', image: 'col-shorts',
    text: 'Cargo, chino, knit and denim shorts in cotton twill, poly-cotton, linen blends and hemp.',
    items: ['Cargo', 'Chino', 'Knit', 'Denim'],
  },
  {
    title: 'Ladies’ Denim', label: 'Tops & bottoms', image: 'col-denim',
    text: '10–11.5 oz cotton twill and lyocell denim: wide-leg and flared jeans, jackets, vests and co-ords.',
    items: ['Jeans', 'Jackets', 'Vests', 'Co-ords'],
  },
  {
    title: 'Newborn & Kids', label: 'Babywear', image: 'col-newborn',
    text: 'Cotton rompers, sleepsuits, bodysuits, sets, dresses, T-shirts and polos for babies and kids.',
    items: ['Rompers', 'Bodysuits', 'Sets', 'Dresses'],
  },
  {
    title: 'Kids’ Knit Sweaters', label: '7GG flat knits', image: 'col-sweaters',
    text: 'Cotton and acrylic 7-gauge pullovers and cardigans, from 3 months to 12 years.',
    items: ['Pullovers', 'Cardigans', '3M – 12Y'],
  },
]

export const about = {
  overview: [
    'Headquartered in Dhaka, Fit Tech Holdings Ltd. is a new company with one clear focus: knit apparel, from concept to market-ready product. We bring yarn, fabric, design and production together so global buyers deal with one accountable partner for jersey, fleece, rib and sweater programmes.',
    'From trend research and fabric development to sampling, bulk production and final inspection, our team manages every milestone in Bangladesh, the world’s second-largest apparel manufacturing hub, with production placed only in factories that meet buyer social, environmental and safety standards.',
  ],
}

// The order workflow, from the profile's service pillars
export const process = [
  { title: 'Trend & tech pack', text: 'Global fashion direction turned into commercial knit styles and a tech pack.' },
  { title: 'Fabric development', text: 'Yarn, structure, weight, handfeel and finish built to the brief.' },
  { title: 'Sealed sample', text: 'Sampling ahead of season, through to the sealed sample you approve.' },
  { title: 'Knitting & dyeing', text: 'The calendar runs backward from your ex-factory date, starting here.' },
  { title: 'Cut, sew & finish', text: 'Cutting, sewing and finishing in compliant partner factories.' },
  { title: 'QC & shipment', text: 'Shrinkage, GSM, colour fastness, pilling and measurements checked first.' },
]

export const development = {
  intro: 'Our design and development team turns global fashion direction into commercial knit styles. We build the fabric to the brief, from yarn and structure to weight, handfeel and finish, and sample ahead of season, from concept sketch and tech pack to sealed sample, so your buying team can select early and bulk production starts on time.',
  blocks: [
    {
      title: 'Trend insight', image: 'studio-wall',
      text: 'Global fashion direction translated into commercial knit styles. Each season we present developed collections, such as men’s summer knits, ladies’ summer sets, shorts programmes and kids’ knitwear, so your team starts from finished ideas rather than a blank page.',
    },
    {
      title: 'Fabric development', image: 'fabric-studio',
      text: 'Yarn, structure, weight, handfeel and finish built to the brief. Single jersey, rib, interlock, piqué, French terry, brushed fleece and waffle, each developed to the GSM and hand your product needs, with recycled and organic options on request.',
    },
    {
      title: 'Sampling ahead of season', image: 'studio',
      text: 'From concept sketch and tech pack to sealed sample. Proto, fit, size-set and pre-production samples are planned ahead of the season, with pattern, shrinkage and construction fixed before bulk fabric is cut.',
    },
  ],
  samples: [
    { code: 'Proto', name: 'Proto sample', text: 'First interpretation of your tech pack and concept sketch.' },
    { code: 'Fit', name: 'Fit sample', text: 'Pattern, grading and construction corrected on the body.' },
    { code: 'Size set', name: 'Size-set sample', text: 'Every size checked against the graded spec.' },
    { code: 'PP', name: 'Pre-Production', text: 'Bulk fabric and trims, signed off before cutting.' },
    { code: 'Sealed', name: 'Sealed sample', text: 'The approved reference bulk production is checked against.' },
  ],
}

export const sourcing = {
  intro: 'Our supply chain and merchandising teams manage end-to-end sourcing of yarns, knit and woven fabrics, trims, and export packaging to keep bulk garment production in Bangladesh running on schedule. Headquartered in Dhaka, we coordinate both local mill bookings and nominated offshore fabric imports—verifying GSM, colorfastness, shrinkage, and Transaction Certificates (TCs) before materials enter the cutting room.',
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
  intro: 'We treat sustainability as a sourcing discipline, planned into materials and processes from the first brief rather than added at the end. Social, ethical and structural compliance is a condition of every order: production is placed only with Bangladeshi factories that meet buyer social, environmental and safety standards, and our team checks that they keep meeting them.',
  commitment: [
    { icon: 'layers', title: 'Responsible materials', text: 'Preference for recycled fibres, low-impact dyes and certified inputs, from recycled polyester to responsible cellulosics.' },
    { icon: 'leaf', title: 'Organic cotton', text: 'GOTS-aligned organic cotton programmes on request, with Transaction Certificates for chain-of-custody.' },
    { icon: 'drop', title: 'Cleaner processing', text: 'Attention to water, energy and chemical management in dyeing and finishing, with ZDHC-compliant chemistry.' },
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
