// All website content lives here, so text can change without touching layout.
// Later this moves to Supabase and is edited from the admin panel.
// SAMPLE CONTENT: photos are Unsplash stand-ins and the projects, stats,
// testimonials and articles are placeholders until the client sends real ones.

export const img = (id, w = 1400, q = 72) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const studio = {
  name: 'Stellar Design Co.',
  tagline: 'Desire Meets Design',
  phone: '+91 97675 83436',
  whatsapp: '919767583436',
  email: 'care@stellardesignco.in',
  instagram: 'https://www.instagram.com/stellardesignbyalka',
  instagramHandle: '@stellardesignbyalka',
  base: 'New Delhi',
  hours: 'Mon–Sat · 10am–7pm', // placeholder: confirm with client
};

export const waLink = (text = "Hi Stellar Design Co., I'd like to discuss my space.") =>
  `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/services/', label: 'Services' },
  { href: '/process/', label: 'Process' },
  { href: '/about/', label: 'About' },
  { href: '/journal/', label: 'Journal' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export const heroImage = img('1600210492486-724fe5c67fb0', 2200, 75);

export const projectTypes = [
  'Apartments', 'Villas', 'Farmhouses', 'Builder floors', 'Holiday homes',
  'Offices', 'Boutiques', 'Cafés', 'Clinics',
];

// placeholders: confirm real numbers with client
export const stats = [
  { value: 8, label: 'Years designing' },
  { value: 60, suffix: '+', label: 'Spaces delivered' },
  { value: 8, label: 'Cities' },
  { value: 48, suffix: 'h', label: 'Reply time' },
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'res', label: 'Residential' },
  { id: 'com', label: 'Commercial' },
  { id: 'cafe', label: 'Café' },
  { id: 'turn', label: 'Turnkey' },
];

// SAMPLE projects
export const projects = [
  {
    slug: 'courtyard-residence', title: 'The Courtyard Residence', city: 'Gurugram', size: '4 BHK', area: '3,200 sq ft', year: 2025,
    tag: 'Turnkey', types: ['res', 'turn'], service: 'Turnkey', style: 'Warm modern Indian',
    cover: img('1618221195710-dd6b41faaea6'),
    summary: 'A calm family home built around light, storage and one stone-clad courtyard wall.',
    brief: 'A young family moving from Singapore wanted a home that felt calm, hid everyday clutter and had room for visiting grandparents.',
    approach: 'We opened the kitchen to the dining room, carried one stone-clad wall through the living spaces, and built full-height storage into every room so surfaces stay clear.',
    scope: ['Living & dining', 'Modular kitchen', '3 bedrooms', 'Pooja unit', 'False ceiling & lighting', 'Loose furniture & styling'],
    gallery: ['1618221195710-dd6b41faaea6', '1600573472550-8090b5e0745e', '1617806118233-18e1de247200', '1600494603989-9650cf6ddd3d', '1595526114035-0d45ed16cfbf', '1584622650111-993a426fbf0a'].map((id) => img(id)),
    before: img('1502672260266-1c1ef2d93688'),
  },
  {
    slug: 'sea-breeze-apartment', title: 'Sea-Breeze Apartment', city: 'Mumbai', size: '3 BHK', area: '1,450 sq ft', year: 2025,
    tag: 'Residential', types: ['res'], service: 'Design + supervision', style: 'Light contemporary',
    cover: img('1616486338812-3dadae4b4ace'),
    summary: 'A compact sea-facing flat made to feel twice its size, with finishes chosen for monsoon humidity.',
    brief: 'A couple working from home needed two workspaces, a guest room and storage, without losing the sea view.',
    approach: 'Folding partitions turn the study into a guest room. Moisture-resistant boards, marine-grade ply and sealed stone keep the home looking new through the monsoon.',
    scope: ['Living room', 'Study / guest room', 'Master bedroom', 'Kitchen', 'Wardrobes'],
    gallery: ['1616486338812-3dadae4b4ace', '1600607687939-ce8a6c25118c', '1513694203232-719a280e022f', '1556911220-bff31c812dba', '1505691938895-1758d7feb511'].map((id) => img(id)),
  },
  {
    slug: 'brew-and-brass-cafe', title: 'Brew & Brass Café', city: 'Pune', size: 'Café', area: '1,100 sq ft', year: 2024,
    tag: 'Café', types: ['cafe', 'com'], service: 'Turnkey', style: 'Industrial warm',
    cover: img('1554118811-1e0d58224f24'),
    summary: 'A neighbourhood café with brass, timber and a long counter that brings people together.',
    brief: 'The owners wanted a café that works for laptops in the morning and conversations at night, opening in under eight weeks.',
    approach: 'Zoned seating, a 9-metre counter, warm dimmable lighting and durable brass and timber finishes. Built turnkey in seven weeks.',
    scope: ['Layout & seating plan', 'Counter & back bar', 'Lighting design', 'Signage & graphics', 'Furniture sourcing'],
    gallery: ['1554118811-1e0d58224f24', '1501339847302-ac426a4a7cbb', '1600121848594-d8644e57abab', '1567016432779-094069958ea5'].map((id) => img(id)),
  },
  {
    slug: 'haveli-revival', title: 'Haveli Revival', city: 'Udaipur', size: 'Villa', area: '6,000 sq ft', year: 2024,
    tag: 'Villa', types: ['res', 'turn'], service: 'Turnkey', style: 'Heritage-inspired',
    cover: img('1600585154340-be6161a56a0c'),
    summary: 'A family haveli brought back to life for three generations, keeping its jharokhas and stone.',
    brief: 'Restore the old character, add modern kitchens and bathrooms, and keep the house cool through Rajasthan summers.',
    approach: 'We kept the stone, jharokhas and courtyard, used lime plaster and cross-ventilation for comfort, and added discreet modern services.',
    scope: ['Restoration', 'Courtyard & terraces', '5 bedrooms', 'Kitchens & bathrooms', 'Custom furniture'],
    gallery: ['1600585154340-be6161a56a0c', '1600488999585-e4364713b90a', '1600566753190-17f0baa2a6c3', '1613490493576-7fde63acd811', '1564078516393-cf04bd966897'].map((id) => img(id)),
  },
  {
    slug: 'studio-ninety', title: 'Studio Ninety', city: 'Noida', size: 'Office', area: '2,400 sq ft', year: 2023,
    tag: 'Office', types: ['com'], service: 'Design + supervision', style: 'Minimal',
    cover: img('1524758631624-e2822e304c36'),
    summary: 'A bright office for a 40-person design team, with quiet rooms and a café-style pantry.',
    brief: 'A growing team needed focus space, meeting rooms and a place to gather, inside a tight lease budget.',
    approach: 'Open desks by the windows, acoustic phone booths, two glass meeting rooms and a pantry that doubles as a town-hall space.',
    scope: ['Workspace planning', 'Meeting rooms', 'Pantry', 'Acoustics', 'Lighting'],
    gallery: ['1524758631624-e2822e304c36', '1497366216548-37526070297c', '1604014237800-1c9102c219da', '1586023492125-27b2c045efd7'].map((id) => img(id)),
  },
  {
    slug: 'quiet-linen-bedroom', title: 'Quiet Linen Bedroom', city: 'Delhi', size: 'Single room', area: '280 sq ft', year: 2025,
    tag: 'Residential', types: ['res'], service: 'Design only', style: 'Soft minimal',
    cover: img('1505693416388-ac5ce068fe85'),
    summary: 'A master bedroom makeover in soft linen, oak and warm light, finished in five weeks.',
    brief: 'Turn a cluttered bedroom into a restful retreat, with better storage and a reading corner.',
    approach: 'A floor-to-ceiling wardrobe wall, an upholstered headboard with hidden lighting, and a window seat for reading.',
    scope: ['Wardrobe wall', 'Headboard & lighting', 'Window seat', 'Curtains & soft furnishing'],
    gallery: ['1505693416388-ac5ce068fe85', '1631679706909-1844bbd07221', '1522708323590-d24dbb6b0267', '1616594039964-ae9021a400a0'].map((id) => img(id)),
  },
];

export const services = [
  {
    slug: 'design-only', title: 'Design only', best: 'Best if you have a contractor',
    intro: 'Our full design, handed over as clear drawings your own team can build from.',
    items: ['Space planning & 2D layouts', '3D visualisations of key rooms', 'Working drawings & BOQ', 'Material & furniture specs'],
  },
  {
    slug: 'design-supervision', title: 'Design + supervision', best: 'Best for peace of mind',
    intro: 'Our full design, plus regular site supervision so the work matches the drawings.',
    items: ['Everything in Design only', 'Planned site visits at key stages', 'Stage-wise quality checklist', 'Photo updates on WhatsApp'],
  },
  {
    slug: 'turnkey', title: 'Turnkey', best: 'Best if you want it all handled',
    intro: 'We manage everything from concept to handover: contractors, vendors, procurement and quality.',
    items: ['Concept to handover, one team', 'Contractors, vendors & procurement', 'Styling, deep clean & handover kit', 'Workmanship warranty'],
  },
];

export const deliverables = [
  { name: 'Design options', what: '2 initial options, first in 2D, then in 3D' },
  { name: '2D layouts', what: 'Furniture, electrical, false ceiling and wall elevations' },
  { name: '3D views', what: 'Rendered views of each key room for the chosen option' },
  { name: 'Walkthrough video', what: '1 rendered walkthrough of the final design' },
  { name: 'Revisions', what: '2–3 rounds at the concept and 3D stages' },
  { name: 'BOQ', what: 'Itemised bill of quantities, so you know the cost of every item' },
];

export const singleRooms = [
  'Modular kitchen', 'Wardrobes', 'Living room', 'Bedroom', "Kids' room", 'Pooja room', 'Bathroom', 'E-design (anywhere in India)',
];

export const steps = [
  { title: 'Discovery', text: 'A free 20–30 minute call about your space, lifestyle, budget and timeline, then a site visit or detailed online consultation.' },
  { title: 'Concept', text: 'Space-planning options and a mood board that sets the look and feel. Your brief is confirmed in English and Hindi.', pay: '50% advance on accepting proposal' },
  { title: 'Design development', text: '3D views of key spaces, refined with your feedback. Approve or request changes with one tap.' },
  { title: 'Drawings & specifications', text: 'Detailed working drawings, a material palette and a bill of quantities, so you know the cost of every item.', pay: '25% on design finalisation' },
  { title: 'Execution', text: 'Work begins under our supervision or turnkey management, with stage sign-offs and progress photos.' },
  { title: 'Styling & handover', text: 'Décor and styling, a final quality check, a snag list closed out, and your keys with a handover kit.', pay: '25% balance on handover' },
];

export const payments = [
  { type: 'Design + supervision', advance: '50%', design: '25%', handover: '25%' },
  { type: 'Design only', advance: '50%', design: '50% with design files', handover: '—' },
  { type: 'Turnkey', advance: '50%', design: '25%', handover: '25%' },
];

// project counts are placeholders
export const cities = [
  { name: 'Delhi NCR', region: 'Studio · Delhi, Gurugram, Noida', lat: 28.61, lon: 77.21, projects: 24, home: true },
  { name: 'Jaipur', region: 'Rajasthan', lat: 26.91, lon: 75.79, projects: 4 },
  { name: 'Bhilwara', region: 'Rajasthan', lat: 25.35, lon: 74.63, projects: 5 },
  { name: 'Udaipur', region: 'Rajasthan', lat: 24.58, lon: 73.71, projects: 3 },
  { name: 'Mumbai', region: 'Maharashtra', lat: 19.08, lon: 72.88, projects: 11 },
  { name: 'Pune', region: 'Maharashtra', lat: 18.52, lon: 73.86, projects: 7 },
];

export const cityNotes = [
  { city: 'Mumbai & Pune', text: 'Housing society rules, work-hour limits and permissions, and monsoon humidity when choosing materials.' },
  { city: 'Rajasthan', text: 'Heat, dust and dry conditions, and sensitive work with jharokhas, stone and courtyards.' },
  { city: 'Delhi NCR', text: 'Builder handover norms, RWA rules and seasonal pollution restrictions on construction.' },
];

// placeholder rates (₹ per sq ft): the client must set the real ones
export const estimator = {
  cities: [
    { label: 'Delhi NCR', factor: 1 },
    { label: 'Mumbai', factor: 1.12 },
    { label: 'Pune', factor: 1.02 },
    { label: 'Rajasthan', factor: 0.92 },
  ],
  homes: [
    { label: '1 BHK', area: 650 },
    { label: '2 BHK', area: 1000 },
    { label: '3 BHK', area: 1450 },
    { label: '4 BHK', area: 2100 },
    { label: 'Villa', area: 3800 },
  ],
  finishes: [
    { label: 'Essential', rate: 1500 },
    { label: 'Premium', rate: 2300 },
    { label: 'Luxury', rate: 3600 },
  ],
};

export const portalImage = img('1631679706909-1844bbd07221', 600, 60);

// PLACEHOLDERS: replace with real client quotes before launch
export const testimonials = [
  { quote: 'They designed our Gurugram home while we were still in Singapore. Every decision came to us on WhatsApp with photos, and it looked exactly like the 3D views.', who: 'Placeholder · 4 BHK, Gurugram' },
  { quote: 'The BOQ listed every item before work began. No surprises, no hidden costs, and the café opened on the day we had planned.', who: 'Placeholder · Café, Pune' },
  { quote: 'She understood our haveli. The jharokhas and stone stayed, and the house finally works for three generations.', who: 'Placeholder · Villa, Udaipur' },
];

// SAMPLE articles
export const posts = [
  {
    slug: 'modular-kitchen-mumbai-monsoon', cat: 'Kitchens', read: '6 min read', date: '2 Dec 2026',
    title: "Choosing a modular kitchen for Mumbai's monsoon humidity",
    image: img('1556911220-bff31c812dba', 1600),
    intro: 'Four months of damp air can swell boards, rust hinges and lift laminates. A few early choices keep a Mumbai kitchen looking new for years.',
    body: [
      ['Start with the carcass', 'Use BWP (boiling water proof) marine plywood for the sink unit and the units on either side, and HDHMR or BWR ply elsewhere. Edge-band every cut edge, including the hidden ones.'],
      ['Pick finishes that seal', 'Acrylic, PU and good laminates all work. What matters is a sealed edge. Avoid raw veneer near the hob and sink.'],
      ['Hardware is not where you save', 'Stainless steel or properly coated hinges and channels last. Cheap ones rust within a season and the doors start to sag.'],
      ['Let it breathe', 'A chimney that vents outside, a gap behind tall units and a small vent in the sink base stop moisture from sitting inside the cabinets.'],
    ],
  },
  {
    slug: 'where-to-save-where-to-invest-3bhk', cat: 'Budgets', read: '4 min read', date: '18 Nov 2026',
    title: 'Where to save and where to invest in a 3 BHK',
    image: img('1586023492125-27b2c045efd7', 1600),
    intro: 'A good budget is not about spending less everywhere. It is about spending on what you touch every day and saving on what you can change later.',
    body: [
      ['Invest: what is hard to change', 'Electrical layout, plumbing, waterproofing, wardrobes and the kitchen. Redoing these later costs far more than doing them right once.'],
      ['Invest: what you touch daily', 'Hardware, the mattress, the sofa you sit on every evening and good lighting.'],
      ['Save: what you can upgrade later', 'Décor, art, rugs, curtains and loose side furniture. Start simple and add pieces over time.'],
      ['Save: over-designed ceilings', 'A clean ceiling with well-placed lights usually looks better, and costs less, than heavy false-ceiling patterns.'],
    ],
  },
  {
    slug: 'designing-with-vastu', cat: 'Vastu', read: '5 min read', date: '4 Nov 2026',
    title: 'Designing with Vastu, without losing style',
    image: img('1600607687939-ce8a6c25118c', 1600),
    intro: 'Vastu and good design want the same things more often than people think: light, air, order and calm.',
    body: [
      ['Share the guidance early', 'Bring your Vastu consultant’s notes to the first meeting. Planning around them from day one costs nothing; changing a finished layout costs a lot.'],
      ['Work with directions, not against them', 'Pooja rooms, kitchens and the master bedroom placement can usually follow Vastu while still flowing well.'],
      ['Use finishes to balance', 'Colours, materials and lighting can soften a direction that the layout cannot avoid.'],
    ],
  },
];

export const instagram = [
  '1567016432779-094069958ea5', '1600121848594-d8644e57abab', '1615873968403-89e068629265',
  '1493809842364-78817add7ffb', '1502672260266-1c1ef2d93688', '1600210492486-724fe5c67fb0',
].map((id) => img(id, 500, 60));

export const about = {
  image: img('1560448204-e02f11c3d0e2', 1200),
  // placeholder story: the client fills the "About you" tab of the details form
  story: [
    'Stellar Design Co. is an interior design studio based in New Delhi, working on homes and select commercial spaces across Delhi NCR, Mumbai, Pune and Rajasthan.',
    'We do not work in one fixed style. Our work ranges from contemporary and minimal to warm modern Indian, classic and heritage-inspired interiors. Every home is designed around how you live and what you love.',
    'Design, drawings and material selection are led by our core team. On site, we work with trusted local contractors and craftsmen, and a supervisor reports to us daily with photos and progress updates.',
  ],
  values: [
    { title: 'Transparent', text: 'An itemised BOQ before work begins, and your approval before any change in cost.' },
    { title: 'Personal', text: 'A dedicated project manager and a project WhatsApp group for every client.' },
    { title: 'Careful', text: 'Stage-wise quality checks and photo documentation at every milestone.' },
  ],
};

export const beforeAfterImage = img('1502672260266-1c1ef2d93688', 1800);
