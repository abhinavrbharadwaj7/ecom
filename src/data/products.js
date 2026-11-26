const img = (name) => `/images/${name}.jpg`;

export const CATEGORIES = ['Chronograph', 'Dress', 'Diver', 'Minimalist', 'Field', 'Sport'];
export const MOVEMENTS = ['Automatic', 'Quartz', 'Mechanical', 'Solar'];
export const STRAPS = ['Leather', 'Steel', 'NATO', 'Rubber', 'Mesh'];
export const DIALS = ['Black', 'White', 'Blue', 'Silver', 'Brown', 'Grey', 'Champagne'];

const base = [
  {
    id: 'ax-c120', series: 'AURIX Chrono', model: 'AX-C120', size: 42, price: 249, oldPrice: 498,
    badge: '50% OFF', category: 'Chronograph', movement: 'Quartz', strap: 'Leather', dial: 'White',
    caseMaterial: 'Stainless Steel', water: 100, gender: 'Men', rating: 4.8, reviews: 412, stock: 14,
    images: ['w-aurix', 'w-velocity', 'life-rock'], occasions: ['Everyday', 'Weekend', 'Sport'],
    tags: ['panda', 'racing', 'tachymeter', 'contrast'],
    description: 'A racing-inspired panda chronograph with crisp sub-dials, a tachymeter bezel and a supple leather strap that softens with every wear.',
  },
  {
    id: 'nv-a98', series: 'NOVA Classic', model: 'NV-A98', size: 42, price: 199, badge: 'New Arrival',
    category: 'Dress', movement: 'Quartz', strap: 'Leather', dial: 'White', caseMaterial: 'Stainless Steel',
    water: 50, gender: 'Unisex', rating: 4.7, reviews: 268, stock: 22,
    images: ['w-nova', 'w-atelier', 'life-suit'], occasions: ['Office', 'Formal', 'Everyday'],
    tags: ['classic', 'clean', 'slim', 'brown leather'],
    description: 'Understated and endlessly versatile. A clean white dial, slim polished case and walnut-brown leather made for the boardroom and beyond.',
  },
  {
    id: 'sp-x55', series: 'STEEL PRO', model: 'SP-X55', size: 44, price: 299, oldPrice: 598, badge: '50% OFF',
    category: 'Diver', movement: 'Automatic', strap: 'Steel', dial: 'Black', caseMaterial: 'Stainless Steel',
    water: 300, gender: 'Men', rating: 4.9, reviews: 731, stock: 8,
    images: ['w-steelpro', 'life-flatlay', 'life-water'], occasions: ['Sport', 'Travel', 'Adventure'],
    tags: ['diver', 'rotating bezel', 'lume', 'bracelet', 'swim'],
    description: 'A professional-grade diver with a unidirectional ceramic bezel, luminous indices and 300m water resistance. Built for the deep, refined for the city.',
  },
  {
    id: 'nr-m01', series: 'NOIR Minimal', model: 'NR-M01', size: 40, price: 179, badge: 'Bestseller',
    category: 'Minimalist', movement: 'Quartz', strap: 'Mesh', dial: 'Black', caseMaterial: 'PVD Steel',
    water: 50, gender: 'Unisex', rating: 4.6, reviews: 389, stock: 30,
    images: ['w-noir', 'life-trio'], occasions: ['Everyday', 'Office', 'Evening'],
    tags: ['all black', 'minimal', 'mesh', 'bauhaus', 'slim'],
    description: 'Bauhaus-inspired minimalism in matte black. A Milanese mesh strap, a single accent seconds hand and nothing you do not need.',
  },
  {
    id: 'hf-n36', series: 'HERITAGE Field', model: 'HF-N36', size: 40, price: 159, badge: 'New Arrival',
    category: 'Field', movement: 'Quartz', strap: 'NATO', dial: 'Black', caseMaterial: 'Brushed Steel',
    water: 100, gender: 'Men', rating: 4.5, reviews: 197, stock: 18,
    images: ['w-heritage', 'life-rock'], occasions: ['Weekend', 'Adventure', 'Travel'],
    tags: ['military', 'nato', 'rugged', 'gold accents', 'outdoor'],
    description: 'Military-inspired legibility with gilt accents and a hard-wearing NATO strap. Ready for trails, travel and long weekends.',
  },
  {
    id: 'rs-c40', series: 'ROSÉ Chrono', model: 'RS-C40', size: 40, price: 329, oldPrice: 389, badge: 'Limited',
    category: 'Chronograph', movement: 'Quartz', strap: 'Leather', dial: 'Champagne', caseMaterial: 'Rose Gold PVD',
    water: 50, gender: 'Women', rating: 4.8, reviews: 156, stock: 5,
    images: ['w-rose', 'life-suit'], occasions: ['Evening', 'Formal', 'Gift'],
    tags: ['rose gold', 'elegant', 'gift', 'champagne', 'feminine'],
    description: 'Warm rose-gold tones meet a champagne sunray dial. A refined chronograph that moves effortlessly from day to evening.',
  },
  {
    id: 'lm-w20', series: 'LUMEN White', model: 'LM-W20', size: 38, price: 139, badge: null,
    category: 'Minimalist', movement: 'Quartz', strap: 'Rubber', dial: 'Black', caseMaterial: 'Aluminium',
    water: 50, gender: 'Women', rating: 4.4, reviews: 121, stock: 40,
    images: ['w-lumen'], occasions: ['Everyday', 'Sport', 'Weekend'],
    tags: ['white', 'lightweight', 'modern', 'rubber', 'summer'],
    description: 'Featherlight and fresh. A sculpted white case, soft silicone strap and a jet-black dial for a modern, sporty look.',
  },
  {
    id: 'at-d38', series: 'ATELIER Classic', model: 'AT-D38', size: 38, price: 219, badge: null,
    category: 'Dress', movement: 'Mechanical', strap: 'Leather', dial: 'White', caseMaterial: 'Rose Gold PVD',
    water: 30, gender: 'Women', rating: 4.7, reviews: 204, stock: 12,
    images: ['w-atelier', 'w-nova'], occasions: ['Formal', 'Office', 'Gift'],
    tags: ['hand-wound', 'elegant', 'slim', 'taupe leather'],
    description: 'A hand-wound mechanical dress watch with a porcelain-white dial, slender hands and a taupe leather strap. Quiet luxury, perfected.',
  },
  {
    id: 'vc-r44', series: 'VELOCITY Chrono', model: 'VC-R44', size: 44, price: 349, oldPrice: 429, badge: 'Sale',
    category: 'Sport', movement: 'Automatic', strap: 'Leather', dial: 'White', caseMaterial: 'Stainless Steel',
    water: 100, gender: 'Men', rating: 4.8, reviews: 288, stock: 9,
    images: ['w-velocity', 'w-aurix'], occasions: ['Sport', 'Weekend', 'Evening'],
    tags: ['motorsport', 'chronograph', 'tachymeter', 'bold'],
    description: 'Born from motorsport. An automatic chronograph with a high-contrast dial and track-ready tachymeter scale.',
  },
  {
    id: 'mn-s41', series: 'MONOLITH Steel', model: 'MN-S41', size: 41, price: 389, badge: null,
    category: 'Dress', movement: 'Automatic', strap: 'Steel', dial: 'Grey', caseMaterial: 'Stainless Steel',
    water: 100, gender: 'Men', rating: 4.7, reviews: 143, stock: 11,
    images: ['w-monolith', 'w-sentinel'], occasions: ['Office', 'Everyday', 'Formal'],
    tags: ['integrated bracelet', 'sunburst', 'architectural'],
    description: 'Architectural lines and an integrated steel bracelet frame a slate-grey sunburst dial. A modern icon in the making.',
  },
  {
    id: 'om-600', series: 'OCEAN Master', model: 'OM-600', size: 43, price: 459, badge: 'New Arrival',
    category: 'Diver', movement: 'Automatic', strap: 'Steel', dial: 'Grey', caseMaterial: 'Titanium',
    water: 600, gender: 'Men', rating: 4.9, reviews: 512, stock: 7,
    images: ['w-ocean', 'w-steelpro', 'life-water'], occasions: ['Adventure', 'Sport', 'Travel'],
    tags: ['titanium', 'professional diver', 'helium valve', 'orange accent'],
    description: 'A titanium professional diver rated to 600m with a helium escape valve, orange accents and an exhibition caseback.',
  },
  {
    id: 'az-b39', series: 'AZURE Strap', model: 'AZ-B39', size: 39, price: 189, badge: null,
    category: 'Dress', movement: 'Automatic', strap: 'Leather', dial: 'Silver', caseMaterial: 'Stainless Steel',
    water: 50, gender: 'Unisex', rating: 4.6, reviews: 98, stock: 19,
    images: ['w-azure', 'w-nova'], occasions: ['Weekend', 'Everyday', 'Office'],
    tags: ['blue strap', 'vintage', 'summer', 'sector dial'],
    description: 'A vintage-inspired silver sector dial on a cornflower-blue suede strap. Effortless summer style with automatic heart.',
  },
  {
    id: 'rg-t36', series: 'REGENT Two-Tone', model: 'RG-T36', size: 36, price: 549, badge: 'Limited',
    category: 'Dress', movement: 'Automatic', strap: 'Steel', dial: 'Brown', caseMaterial: 'Two-Tone Steel',
    water: 100, gender: 'Women', rating: 4.9, reviews: 176, stock: 4,
    images: ['w-regent', 'life-suit'], occasions: ['Formal', 'Evening', 'Gift'],
    tags: ['two-tone', 'fluted bezel', 'jubilee', 'luxury', 'date'],
    description: 'A fluted bezel, five-link bracelet and chocolate dial in warm two-tone. Our most coveted piece of jewellery-grade watchmaking.',
  },
  {
    id: 'sn-e40', series: 'SENTINEL Steel', model: 'SN-E40', size: 40, price: 279, badge: null,
    category: 'Sport', movement: 'Automatic', strap: 'Steel', dial: 'White', caseMaterial: 'Stainless Steel',
    water: 200, gender: 'Unisex', rating: 4.7, reviews: 233, stock: 16,
    images: ['w-sentinel', 'w-monolith'], occasions: ['Everyday', 'Office', 'Travel'],
    tags: ['explorer', 'versatile', 'bracelet', 'one watch collection'],
    description: 'The do-it-all watch. A crisp white explorer dial, polished bracelet and 200m water resistance for every day of the year.',
  },
  {
    id: 'ob-l42', series: 'OBSIDIAN Leather', model: 'OB-L42', size: 42, price: 239, oldPrice: 299, badge: 'Sale',
    category: 'Dress', movement: 'Automatic', strap: 'Leather', dial: 'Black', caseMaterial: 'Stainless Steel',
    water: 100, gender: 'Men', rating: 4.6, reviews: 187, stock: 13,
    images: ['w-obsidian', 'w-midnight'], occasions: ['Evening', 'Office', 'Formal'],
    tags: ['black dial', 'date window', 'stitched leather'],
    description: 'A deep obsidian dial, faceted baton hands and a hand-stitched black leather strap. Dark, sharp and impossibly elegant.',
  },
  {
    id: 'ec-c45', series: 'ECLIPSE Chrono', model: 'EC-C45', size: 45, price: 399, badge: null,
    category: 'Chronograph', movement: 'Solar', strap: 'Rubber', dial: 'Black', caseMaterial: 'Black Ceramic',
    water: 200, gender: 'Men', rating: 4.8, reviews: 264, stock: 10,
    images: ['w-eclipse', 'life-trio'], occasions: ['Sport', 'Adventure', 'Evening'],
    tags: ['solar', 'ceramic', 'stealth', 'no battery change'],
    description: 'Light-powered and stealth-finished. A black ceramic chronograph that charges from any light source and never needs a battery.',
  },
  {
    id: 'mb-n41', series: 'MARINE Blue', model: 'MB-N41', size: 41, price: 269, badge: 'New Arrival',
    category: 'Dress', movement: 'Automatic', strap: 'Leather', dial: 'Blue', caseMaterial: 'Gold-Tone Steel',
    water: 50, gender: 'Men', rating: 4.7, reviews: 142, stock: 15,
    images: ['w-marine', 'life-sunset'], occasions: ['Evening', 'Formal', 'Gift'],
    tags: ['navy', 'sunray', 'gold tone', 'alligator texture'],
    description: 'A navy sunray dial set in a gold-tone case, paired with an embossed navy leather strap. Made for celebrations.',
  },
  {
    id: 'iv-d40', series: 'IVORY Dress', model: 'IV-D40', size: 40, price: 229, badge: null,
    category: 'Dress', movement: 'Quartz', strap: 'Steel', dial: 'Silver', caseMaterial: 'Two-Tone Steel',
    water: 50, gender: 'Unisex', rating: 4.5, reviews: 88, stock: 21,
    images: ['w-ivory', 'w-sentinel'], occasions: ['Office', 'Formal', 'Everyday'],
    tags: ['silver dial', 'date', 'two-tone', 'classic'],
    description: 'A timeless silver dial with applied indices and a date window on a comfortable two-tone bracelet.',
  },
  {
    id: 'bz-c44', series: 'BRONZE Chrono', model: 'BZ-C44', size: 44, price: 319, badge: null,
    category: 'Chronograph', movement: 'Quartz', strap: 'Steel', dial: 'Brown', caseMaterial: 'Gunmetal Steel',
    water: 100, gender: 'Men', rating: 4.6, reviews: 205, stock: 12,
    images: ['w-bronze', 'w-eclipse'], occasions: ['Weekend', 'Evening', 'Everyday'],
    tags: ['bronze dial', 'gunmetal', 'mesh bracelet', 'bold'],
    description: 'A bronze-toned chronograph dial in a gunmetal case with a fine mesh bracelet. Bold, warm and full of character.',
  },
  {
    id: 'md-s39', series: 'MIDNIGHT Steel', model: 'MD-S39', size: 39, price: 429, badge: 'Bestseller',
    category: 'Sport', movement: 'Automatic', strap: 'Steel', dial: 'Black', caseMaterial: 'Stainless Steel',
    water: 100, gender: 'Men', rating: 4.9, reviews: 1234, stock: 6,
    images: ['w-midnight', 'hero-1', 'w-sentinel'], occasions: ['Everyday', 'Office', 'Evening'],
    tags: ['flagship', 'oyster bracelet', 'black dial', 'icon'],
    description: 'Our flagship. A gloss-black dial, Super-LumiNova indices and a 23-jewel automatic movement with 42 hours of power reserve.',
  },
  {
    id: 'ph-p50', series: 'POCKET Heritage', model: 'PH-P50', size: 50, price: 199, badge: null,
    category: 'Dress', movement: 'Mechanical', strap: 'Steel', dial: 'White', caseMaterial: 'Polished Steel',
    water: 0, gender: 'Unisex', rating: 4.8, reviews: 74, stock: 9,
    images: ['w-pocket'], occasions: ['Formal', 'Gift'],
    tags: ['pocket watch', 'heirloom', 'roman numerals', 'chain', 'wedding'],
    description: 'A hand-wound heirloom pocket watch with Roman numerals and a polished curb chain. A gift that lasts generations.',
  },
];

export const products = base.map((p, i) => ({
  ...p,
  slug: p.id,
  name: `${p.series} ${p.model}`,
  image: img(p.images[0]),
  gallery: p.images.map(img),
  colors: p.dial,
  createdAt: Date.now() - i * 86400000 * 3,
  sizes: [p.size - 2, p.size, p.size + 2].filter((s) => s >= 34 && s <= 50),
}));

export const getProduct = (id) => products.find((p) => p.id === id);

export const heroSlides = [
  { image: img('hero-1'), eyebrow: 'Luxury Watch Brand', title: 'Timeless Elegance\non Your Wrist', text: 'Discover watches crafted with precision, premium materials, and designs that last a lifetime.', cta: 'Explore Collection', to: '/shop' },
  { image: img('hero-2'), eyebrow: 'New · Ocean Master OM-600', title: 'Engineered for\nthe Deep', text: 'Titanium case, 600m water resistance and a helium escape valve. Adventure, refined.', cta: 'Shop Divers', to: '/shop?category=Diver' },
  { image: img('hero-3'), eyebrow: 'The Chronograph Edit', title: 'Every Second,\nMeasured', text: 'Racing heritage, precision sub-dials and solar movements that never need a battery.', cta: 'Shop Chronographs', to: '/shop?category=Chronograph' },
  { image: img('hero-4'), eyebrow: 'Evening Collection', title: 'Dark, Sharp &\nEffortless', text: 'Obsidian dials and hand-stitched leather designed for after-hours elegance.', cta: 'Discover Dress Watches', to: '/shop?category=Dress' },
];

export const features = [
  { n: '1.', title: 'Trusted Precision', text: 'High-quality quartz and automatic movements ensure accurate and dependable timekeeping.' },
  { n: '2.', title: 'Elegant Craftsmanship', text: 'Refined designs with premium finishes, crafted for everyday elegance.' },
  { n: '3.', title: 'Water Resistant Build', text: 'Designed to handle daily splashes and light water exposure with ease.' },
  { n: '4.', title: 'Durable Materials', text: 'Strong cases and scratch-resistant sapphire glass for long-lasting performance.' },
];

export const bento = [
  { title: 'Crafted for Every Second', sub: 'Precision meets elegance', image: img('w-rose'), to: '/shop?category=Chronograph', cta: 'More Details', span: 'wide' },
  { title: 'Premium Materials', sub: 'Scratch & shock resistant', image: img('w-monolith'), to: '/shop?strap=Steel' },
  { title: 'Precision Inside', sub: 'Swiss automatic movement', image: img('w-sentinel'), to: '/shop?movement=Automatic' },
  { title: 'Built to Last', sub: '10 ATM water resistance', image: img('life-water'), to: '/shop?category=Diver' },
  { title: 'Your Style, Your Watch', sub: 'Multiple dial colors', image: img('life-trio'), to: '/finder' },
  { title: 'Trusted Worldwide', sub: '10,000+ customers', image: img('life-suit'), to: '/about' },
];

export const testimonials = [
  { name: 'Amelia Hart', role: 'Verified buyer · NOVA Classic', avatar: img('avatar-1'), rating: 5, text: 'The AI finder nailed it — I asked for something slim for work under $250 and the NOVA was its first pick. It looks twice the price.' },
  { name: 'Daniel Okafor', role: 'Verified buyer · STEEL PRO', avatar: img('avatar-2'), rating: 5, text: 'Wore it snorkelling in Bali for two weeks. Not a scratch, keeps perfect time, and the lume is unreal at night.' },
  { name: 'Sofia Marquez', role: 'Verified buyer · ROSÉ Chrono', avatar: img('avatar-3'), rating: 5, text: 'Bought it as an anniversary gift for myself. The gift packaging and engraving service were beautiful.' },
  { name: 'Lucas Brennan', role: 'Verified buyer · MIDNIGHT Steel', avatar: img('avatar-4'), rating: 4, text: 'Fantastic automatic for the price. Bracelet sizing was easy with the guide and delivery took just two days.' },
];

export const reviewsFor = (p) => {
  const pool = [
    { name: 'Ethan R.', rating: 5, title: 'Exceeded expectations', text: `The ${p.series} feels far more premium in hand than in photos. Finishing on the case is excellent.` },
    { name: 'Priya S.', rating: 5, title: 'Perfect daily wearer', text: `Comfortable all day, and the ${p.strap.toLowerCase()} strap is great quality. Keeps accurate time.` },
    { name: 'Marco D.', rating: 4, title: 'Beautiful dial', text: `The ${p.dial.toLowerCase()} dial changes with the light. Only wish it came with a spare strap.` },
    { name: 'Hannah L.', rating: 5, title: 'Gift well received', text: 'Bought for my partner — the packaging was stunning and engraving came out crisp.' },
    { name: 'Oliver K.', rating: 4, title: 'Great value', text: `At ${p.size}mm it wears true to size. Solid build for the price point.` },
  ];
  return pool;
};

export const posts = [
  {
    slug: 'automatic-vs-quartz', title: 'Automatic vs Quartz: Which Movement Is Right for You?', category: 'Guides',
    date: 'Nov 18, 2026', read: '6 min', image: img('w-ocean'), excerpt: 'Understand the heartbeat of your watch — accuracy, maintenance and the romance of mechanics, explained simply.',
    body: [
      'Every watch is defined by its movement. Quartz movements use a battery and a vibrating crystal to keep time with remarkable accuracy — typically within a few seconds per month. They are affordable, low maintenance and perfect for grab-and-go wearers.',
      'Automatic movements are powered by the motion of your wrist. A weighted rotor winds the mainspring as you move, storing energy for 38–80 hours. They are prized for their craftsmanship, the smooth sweep of the seconds hand and the fact that no battery is ever required.',
      'Which should you choose? If you value precision and convenience, go quartz. If you appreciate tradition, engineering and a watch that feels alive, choose automatic. Still unsure? Ask our AI Watch Concierge — it will weigh your lifestyle, budget and taste in seconds.',
    ],
  },
  {
    slug: 'how-to-choose-case-size', title: 'How to Choose the Perfect Case Size for Your Wrist', category: 'Style',
    date: 'Nov 09, 2026', read: '4 min', image: img('w-atelier'), excerpt: 'From 36mm to 44mm — a simple rule of thumb to find a watch that looks intentional on your wrist.',
    body: [
      'Case size is the single biggest factor in how a watch looks on you. Measure your wrist circumference just below the wrist bone with a soft tape or a strip of paper.',
      'As a guide: wrists under 16cm suit 34–38mm; 16–18cm suit 38–41mm; 18–20cm suit 40–43mm; over 20cm can carry 42mm and above. Lug-to-lug length matters too — the lugs should never overhang your wrist.',
      'Our product pages include an AI Size Advisor. Enter your wrist size and it will tell you how each watch will wear before you buy.',
    ],
  },
  {
    slug: 'caring-for-your-watch', title: 'The Essential Guide to Caring for Your Watch', category: 'Care',
    date: 'Oct 28, 2026', read: '5 min', image: img('life-flatlay'), excerpt: 'Simple habits that keep your timepiece looking and running like new for decades.',
    body: [
      'Wipe your watch with a soft microfibre cloth weekly, and rinse steel bracelets in fresh water after swimming in the sea or a pool.',
      'Keep leather straps away from water and perfume, and rotate straps to let them breathe. Store automatic watches on a winder or set them before wearing.',
      'Service automatic movements every 4–6 years and replace quartz batteries promptly to avoid leaks. Sereno offers complimentary first servicing on every automatic watch.',
    ],
  },
  {
    slug: 'watches-for-every-occasion', title: 'Five Watches for Every Occasion in Your Calendar', category: 'Style',
    date: 'Oct 14, 2026', read: '7 min', image: img('life-suit'), excerpt: 'Office, weekend, black-tie and adventure — build a small collection that covers every moment.',
    body: [
      'A versatile collection does not need to be large. Start with a steel sports watch that can do almost anything, then add a slim dress watch for formal moments.',
      'A rugged field or diver watch covers adventures and travel, while a chronograph adds personality to weekend outfits. Finally, a statement piece — two-tone or rose gold — for celebrations.',
      'Use our Watch Finder to build your capsule collection with AI-matched recommendations for each occasion.',
    ],
  },
];

export const faqs = [
  { q: 'How long does shipping take?', a: 'Orders ship within 24 hours. Express delivery arrives in 1–2 business days, and standard delivery in 3–5 business days. Shipping is free on orders over $150.' },
  { q: 'What is your return policy?', a: 'We offer free 30-day returns on unworn watches in their original packaging. Simply start a return from your account.' },
  { q: 'Do your watches come with a warranty?', a: 'Every Sereno watch includes a 2-year international warranty covering manufacturing defects. Automatic watches receive a complimentary first service.' },
  { q: 'Can I engrave my watch?', a: 'Yes. Complimentary engraving of up to 20 characters is available on the caseback of most models — add it on the product page.' },
  { q: 'How do I size a steel bracelet?', a: 'Every bracelet ships with a sizing tool and instructions, or visit any partner jeweller for free link removal.' },
  { q: 'How does the AI Concierge work?', a: 'Our concierge understands natural requests like "a blue dress watch under $300 for a wedding" and ranks the collection by style, budget, occasion and specification to match you in seconds.' },
];
