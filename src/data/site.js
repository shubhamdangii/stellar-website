// All homepage content lives here, so text can change without touching layout.
// Later this moves to Supabase and is edited from the admin panel.
// Photos are Unsplash placeholders until the client sends real project photos.

const img = (id, w = 1100, q = 70) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const studio = {
  name: 'Stellar Design Co.',
  tagline: 'Desire Meets Design',
  phone: '+91 97675 83436',
  whatsapp: '919767583436',
  email: 'care@stellardesignco.in',
  instagram: 'https://www.instagram.com/stellardesignbyalka',
  instagramHandle: '@stellardesignbyalka',
  hours: 'Mon–Sat · 10am–7pm', // placeholder: confirm with client
};

export const waLink = (text = "Hi Stellar Design Co., I'd like to discuss my space.") =>
  `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;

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

// placeholder projects
export const projects = [
  { title: 'The Courtyard Residence', city: 'Gurugram', size: '4 BHK', area: '3,200 sq ft', tag: 'Turnkey', types: ['res', 'turn'], image: img('1618221195710-dd6b41faaea6') },
  { title: 'Sea-Breeze Apartment', city: 'Mumbai', size: '3 BHK', area: '1,450 sq ft', tag: 'Residential', types: ['res'], image: img('1616486338812-3dadae4b4ace') },
  { title: 'Brew & Brass Café', city: 'Pune', size: 'Café', area: '1,100 sq ft', tag: 'Café', types: ['cafe', 'com'], image: img('1554118811-1e0d58224f24') },
  { title: 'Haveli Revival', city: 'Udaipur', size: 'Villa', area: '6,000 sq ft', tag: 'Villa', types: ['res', 'turn'], image: img('1600585154340-be6161a56a0c') },
  { title: 'Studio Ninety', city: 'Noida', size: 'Office', area: '2,400 sq ft', tag: 'Office', types: ['com'], image: img('1524758631624-e2822e304c36') },
  { title: 'Quiet Linen Bedroom', city: 'Delhi', size: 'Single room', area: '280 sq ft', tag: 'Residential', types: ['res'], image: img('1505693416388-ac5ce068fe85') },
];

export const beforeAfterImage = img('1502672260266-1c1ef2d93688', 1600);

export const services = [
  { title: 'Design only', best: 'Best if you have a contractor', items: ['Space planning & 2D layouts', '3D visualisations of key rooms', 'Working drawings & BOQ', 'Material & furniture specs'] },
  { title: 'Design + supervision', best: 'Best for peace of mind', items: ['Everything in Design only', 'Planned site visits at key stages', 'Stage-wise quality checklist', 'Photo updates on WhatsApp'] },
  { title: 'Turnkey', best: 'Best if you want it all handled', items: ['Concept to handover, one team', 'Contractors, vendors & procurement', 'Styling, deep clean & handover kit', 'Workmanship warranty'] },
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

// project counts are placeholders
export const cities = [
  { name: 'Delhi NCR', lat: 28.61, lon: 77.21, projects: 24, home: true },
  { name: 'Jaipur', lat: 26.91, lon: 75.79, projects: 4 },
  { name: 'Bhilwara', lat: 25.35, lon: 74.63, projects: 5 },
  { name: 'Udaipur', lat: 24.58, lon: 73.71, projects: 3 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, projects: 11 },
  { name: 'Pune', lat: 18.52, lon: 73.86, projects: 7 },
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

export const posts = [
  { cat: 'Kitchens · 6 min read', title: "Choosing a modular kitchen for Mumbai's monsoon humidity", image: img('1556909114-f6e7ad7d3136', 1200) },
  { cat: 'Budgets · 4 min', title: 'Where to save and where to invest in a 3 BHK', image: img('1586023492125-27b2c045efd7', 900) },
  { cat: 'Vastu · 5 min', title: 'Designing with Vastu, without losing style', image: img('1600607687939-ce8a6c25118c', 900) },
];

export const instagram = [
  '1567016432779-094069958ea5', '1600121848594-d8644e57abab', '1615873968403-89e068629265',
  '1493809842364-78817add7ffb', '1502672260266-1c1ef2d93688', '1600210492486-724fe5c67fb0',
].map((id) => img(id, 500, 60));

export const faqTabs = ['Getting started', 'Other cities', 'Services', 'Process', 'Fees', 'Aftercare'];

export const faqs = [
  { q: 'Is the first consultation free?', a: 'The first 20–30 minute call is free. A detailed consultation or site visit is chargeable, and the fee is adjusted against the design fee if you go ahead with the project.' },
  { q: "You're based in Delhi NCR. Can you handle a project in Mumbai, Pune or Rajasthan?", a: 'Yes. Design, drawings and material selection are led by our core team. On site, we work with trusted local contractors, and a site supervisor reports to us daily with photos and progress updates.' },
  { q: 'How long does a project take?', a: 'A single room or kitchen takes about 1 week to design and 2–5 weeks to build. A 2–3 BHK apartment takes 2–3 weeks of design and 12–18 weeks of execution. Villas and large homes take 6–10 weeks of design and 4–8 months on site.' },
  { q: 'Will there be hidden costs?', a: 'No. Everything is itemised in the BOQ. Costs change only if the scope changes, materials are upgraded, or unforeseen site conditions come up, and we always get your approval first.' },
  { q: 'Do you follow Vastu?', a: "We're happy to design with Vastu in mind. Share guidance from your Vastu consultant early on and we'll build it into the layout without compromising on function or style." },
];

export const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#cities', label: 'Cities' },
  { href: '#journal', label: 'Journal' },
  { href: '#faq', label: 'FAQ' },
];
