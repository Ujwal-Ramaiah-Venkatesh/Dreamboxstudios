export const STUDIO_INFO = {
  name: 'Dreambox Studios',
  handle: '@dreambox_studio.in',
  city: 'Bangalore, India',
  address: 'Indiranagar 100 Feet Road & Koramangala 4th Block, Bangalore',
  hours: '10:00 AM – 8:00 PM Daily · By Appointment',
  phone: '+91 98450 24890',
  whatsappNumber: '919845024890',
  email: 'atelier@dreamboxstudios.in',
  instagramUrl: 'https://instagram.com/dreambox_studio.in',
  rating: '4.9 ★',
  reviewCount: '180+ Google Reviews',
};

export const NAV_ITEMS = [
  { label: 'STORIES', href: '#essays' },
  { label: 'PHOTOGRAPHY', href: '#work' },
  { label: 'DISCIPLINES', href: '#services' },
  { label: 'FILMS', href: '#stories' },
  { label: 'INVESTMENT', href: '#packages' },
  { label: 'INQUIRE', href: '#contact' },
];

export const MENU_CHAPTERS = [
  { num: '01', label: 'Selected Real Stories', href: '#essays', preview: '/assets/gallery/photo-5.png' },
  { num: '02', label: 'Photography & Video Archive', href: '#work', preview: '/assets/gallery/photo-6.png' },
  { num: '03', label: 'Model & Fashion Editorial', href: '#services', preview: '/assets/gallery/photo-22.png' },
  { num: '04', label: 'Cinema Films & Albums', href: '#stories', preview: '/assets/gallery/photo-13.png' },
  { num: '05', label: 'Commissions & Investment', href: '#packages', preview: '/assets/gallery/photo-7.png' },
  { num: '06', label: 'Studio Journal', href: '#journal', preview: '/assets/gallery/photo-1.png' },
  { num: '07', label: 'Get In Touch', href: '#contact', preview: '/assets/gallery/photo-8.png' },
];

// Single signature Home Hero video (Reel 3)
export const HERO_FEATURED_VIDEO = {
  id: 'hv3',
  label: 'Reel 03 · Cinema',
  src: '/assets/videos/reel-6.mp4',
  poster: '/assets/gallery/photo-13.png',
};

export const REAL_STORY_ESSAYS = [
  {
    id: 'story-wedding',
    branch: 'Heritage Wedding',
    title: 'Ananya & Vikram',
    subtitle: 'Three days of silk, morning rain, and quiet courtyard vows.',
    location: 'Taj West End · Bangalore',
    cameraNotes: 'Leica SL2-S · Sony α1 · 35mm & 50mm',
    coverSrc: '/assets/gallery/photo-5.png',
    narrative:
      'Rather than staging portraits between rituals, we remained quietly within the cadence of the family home—observing unhurried glances before the muhurtham, warm brass reflections, and laughter long after midnight.',
    frames: [
      '/assets/gallery/photo-5.png',
      '/assets/gallery/photo-1.png',
      '/assets/gallery/photo-9.png',
      '/assets/gallery/photo-13.png',
    ],
  },
  {
    id: 'story-prewedding',
    branch: 'Destination Couple Story',
    title: 'Diya & Rohan',
    subtitle: 'Mist-filtered daylight across quiet estate trails.',
    location: 'Chikmagalur & Nandi Hills',
    cameraNotes: 'Sony α1 · Warm Heritage Film Grade',
    coverSrc: '/assets/gallery/photo-6.png',
    narrative:
      'Photographed at dawn without props or choreography—relying purely on wind, mist, and unguarded presence between two people.',
    frames: [
      '/assets/gallery/photo-6.png',
      '/assets/gallery/photo-10.png',
      '/assets/gallery/photo-23.png',
      '/assets/gallery/photo-24.png',
    ],
  },
  {
    id: 'story-model',
    branch: 'Model & Couture Editorial',
    title: 'The Atelier Lookbook',
    subtitle: 'Sculpted studio light, silhouette, and unhurried poise.',
    location: 'Indiranagar Studio · Bangalore',
    cameraNotes: 'Hasselblad X2D 100C · Natural & Key Light',
    coverSrc: '/assets/gallery/photo-22.png',
    narrative:
      'Crafted for fashion models, designers, and creative houses seeking editorial restraint—balancing clean daylight texture with architectural studio portraiture.',
    frames: [
      '/assets/gallery/photo-22.png',
      '/assets/gallery/photo-4.png',
      '/assets/gallery/photo-25.png',
      '/assets/gallery/photo-26.png',
    ],
  },
  {
    id: 'story-maternity',
    branch: 'Maternity & Intimate Milestones',
    title: 'Meera & Siddharth',
    subtitle: 'Soft linen, quiet anticipation, and a new beginning.',
    location: 'Jayanagar & Daylight Loft',
    cameraNotes: 'Canon EOS R5 · 50mm f/1.2 · Daylight',
    coverSrc: '/assets/gallery/photo-7.png',
    narrative:
      'An unhurried afternoon essay photographed in soft window light—preserving the tenderness of waiting for a new life.',
    frames: [
      '/assets/gallery/photo-7.png',
      '/assets/gallery/photo-11.png',
      '/assets/gallery/photo-16.png',
      '/assets/gallery/photo-27.png',
    ],
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Weddings',
  'Pre-Wedding',
  'Model & Fashion',
  'Maternity & Family',
  'Portraits',
  'Cinema Reels',
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    mediaType: 'photo',
    src: '/assets/gallery/photo-5.png',
    title: 'The Courtyard Muhurtham',
    category: 'Weddings',
    couple: 'Ananya & Vikram',
    location: 'Taj West End, Bangalore',
    camera: 'Leica SL2-S · 50mm Summilux f/1.4',
    exif: '1/320s · f/1.8 · ISO 400',
    story: 'Morning South Indian rituals bathed in filtered courtyard sunlight under heritage rain trees.',
    tall: true,
  },
  {
    id: 'pv1',
    mediaType: 'video',
    videoSrc: '/assets/videos/reel-6.mp4',
    src: '/assets/gallery/photo-13.png',
    title: 'Evening Gala & Celebration Film',
    category: 'Cinema Reels',
    couple: 'Dreambox Cinema',
    location: 'The Leela Palace, Bangalore',
    camera: 'Sony FX6 · 24fps 4K Cinema',
    exif: '1/50s · T2.0 · S-Log3',
    story: 'Non-linear highlight film blending ambient chandelier light, natural sound, and unscripted energy.',
    tall: true,
  },
  {
    id: 'pm1',
    mediaType: 'photo',
    src: '/assets/gallery/photo-22.png',
    title: 'Editorial Model Lookbook',
    category: 'Model & Fashion',
    couple: 'Atelier Portfolio',
    location: 'Indiranagar Daylight Studio',
    camera: 'Hasselblad X2D 100C · 80mm',
    exif: '1/200s · f/2.8 · ISO 100',
    story: 'Clean directional studio lighting crafted for fashion model portfolios, comp cards, and couture lookbooks.',
    tall: true,
  },
  {
    id: 'p2',
    mediaType: 'photo',
    src: '/assets/gallery/photo-6.png',
    title: 'Mist Over Chikmagalur',
    category: 'Pre-Wedding',
    couple: 'Diya & Rohan',
    location: 'Chikmagalur Coffee Estate',
    camera: 'Sony α1 · 35mm GM f/1.4',
    exif: '1/500s · f/1.6 · ISO 200',
    story: 'An unhurried dawn walk through silver oak trails crafted for quiet movement.',
    tall: false,
  },
  {
    id: 'pv2',
    mediaType: 'video',
    videoSrc: '/assets/videos/reel-5.mp4',
    src: '/assets/gallery/photo-1.png',
    title: 'Heritage Wedding Short Film',
    category: 'Cinema Reels',
    couple: 'Traditional & Candid',
    location: 'Bangalore Palace',
    camera: 'Sony α1 · 50mm f/1.2 GM',
    exif: '1/100s · f/1.4 · 4K 50fps',
    story: 'Intimate vows, silk textures, and quiet family warmth woven into a poetic teaser.',
    tall: true,
  },
  {
    id: 'pm2',
    mediaType: 'photo',
    src: '/assets/gallery/photo-4.png',
    title: 'Couture & Silhouette Study',
    category: 'Model & Fashion',
    couple: 'Bangalore Fashion Editorial',
    location: 'Koramangala Stage',
    camera: 'Sony α7R V · 85mm GM f/1.4',
    exif: '1/250s · f/4.0 · ISO 160',
    story: 'Sculpted studio key and rim light celebrating drape, silhouette, and poise.',
    tall: false,
  },
  {
    id: 'p3',
    mediaType: 'photo',
    src: '/assets/gallery/photo-7.png',
    title: 'New Chapter in Linen',
    category: 'Maternity & Family',
    couple: 'Meera & Siddharth',
    location: 'Indiranagar Daylight Loft',
    camera: 'Canon EOS R5 · 50mm f/1.2L',
    exif: '1/250s · f/2.0 · ISO 160',
    story: 'Soft north-facing window light tailored for timeless, calm maternity portraiture.',
    tall: false,
  },
  {
    id: 'pv3',
    mediaType: 'video',
    videoSrc: '/assets/videos/reel-2.mp4',
    src: '/assets/gallery/photo-9.png',
    title: 'Courtyard Vows in Motion',
    category: 'Cinema Reels',
    couple: 'Documentary Cinema',
    location: 'Tamarind Tree, Bangalore',
    camera: 'Sony FX3 · 35mm GM',
    exif: '1/100s · f/1.8 · ISO 400',
    story: 'Quiet handheld motion preserving natural ceremony acoustics and morning light.',
    tall: true,
  },
  {
    id: 'p4',
    mediaType: 'photo',
    src: '/assets/gallery/photo-8.png',
    title: 'Founders & Quiet Presence',
    category: 'Portraits',
    couple: 'Executive Portrait Series',
    location: 'Koramangala Studio',
    camera: 'Hasselblad X2D 100C · 80mm',
    exif: '1/160s · f/4.0 · ISO 100',
    story: 'Understated portrait lighting engineered for creative leaders and press monographs.',
    tall: true,
  },
  {
    id: 'p5',
    mediaType: 'photo',
    src: '/assets/gallery/photo-10.png',
    title: 'Palace Promenade',
    category: 'Pre-Wedding',
    couple: 'Niharika & Kabir',
    location: 'Bangalore Palace Grounds',
    camera: 'Leica Q3 · 28mm Summilux',
    exif: '1/400s · f/2.0 · ISO 250',
    story: 'Architectural lines and late-afternoon sun framing a calm editorial walk.',
    tall: false,
  },
  {
    id: 'p6',
    mediaType: 'photo',
    src: '/assets/gallery/photo-11.png',
    title: 'Langha Voni & Heritage',
    category: 'Maternity & Family',
    couple: 'Rhea & Family',
    location: 'Jayanagar Residence',
    camera: 'Canon EOS R5 · 35mm f/1.4',
    exif: '1/250s · f/2.2 · ISO 500',
    story: 'Documenting traditional half-saree blessings and multi-generational family portraits.',
    tall: false,
  },
  {
    id: 'p7',
    mediaType: 'photo',
    src: '/assets/gallery/photo-12.png',
    title: 'Atelier Craft & Jewellery',
    category: 'Portraits',
    couple: 'Heritage Gold Study',
    location: 'Indiranagar Cyclorama',
    camera: 'Sony α1 · 90mm Macro',
    exif: '1/125s · f/5.6 · ISO 100',
    story: 'Controlled specular highlights celebrating Indian craft for print and editorial.',
    tall: false,
  },
];

export const STUDIO_VIDEO_REELS = [
  {
    id: 'vr1',
    title: 'Signature Wedding Highlight',
    category: 'Weddings & Rituals',
    videoSrc: '/assets/videos/reel-5.mp4',
    poster: '/assets/gallery/photo-1.png',
    camera: '4K Cinema · 24fps',
  },
  {
    id: 'vr2',
    title: 'Heritage Courtyard Vows',
    category: 'Documentary Cinema',
    videoSrc: '/assets/videos/reel-2.mp4',
    poster: '/assets/gallery/photo-5.png',
    camera: 'Anamorphic Story',
  },
  {
    id: 'vr3',
    title: 'Evening Sangeet & Galas',
    category: 'Celebrations',
    videoSrc: '/assets/videos/reel-6.mp4',
    poster: '/assets/gallery/photo-13.png',
    camera: 'Multi-Cam Live Edit',
  },
  {
    id: 'vr4',
    title: 'Pre-Wedding Couple Film',
    category: 'Pre-Wedding',
    videoSrc: '/assets/videos/reel-1.mp4',
    poster: '/assets/gallery/photo-6.png',
    camera: 'Handheld Motion',
  },
  {
    id: 'vr5',
    title: 'Model & Bridal Lookbook',
    category: 'Model & Fashion',
    videoSrc: '/assets/videos/reel-3.mp4',
    poster: '/assets/gallery/photo-9.png',
    camera: 'Daylight Cinema',
  },
  {
    id: 'vr6',
    title: 'Brand & Fashion Film',
    category: 'Commercial',
    videoSrc: '/assets/videos/reel-4.mp4',
    poster: '/assets/gallery/photo-12.png',
    camera: 'Indiranagar Stage',
  },
  {
    id: 'vr7',
    title: 'Destination Monograph',
    category: 'Luxury Feature',
    videoSrc: '/assets/videos/reel-7.mp4',
    poster: '/assets/gallery/photo-20.png',
    camera: 'Aerial + Ground',
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: 'weddings',
    num: '01',
    title: 'Luxury Weddings & Multi-Day Celebrations',
    startingPrice: 'From ₹75,000',
    src: '/assets/gallery/photo-14.png',
    summary:
      'Non-intrusive documentary photography & cinema films for South & North Indian traditions and destination celebrations.',
  },
  {
    id: 'model-shoots',
    num: '02',
    title: 'Model & Fashion Portfolio Shoots',
    startingPrice: 'From ₹12,500',
    src: '/assets/gallery/photo-22.png',
    summary:
      'Agency-ready comp cards, sculpted editorial lighting, indoor cyclorama & street lookbooks with pose direction.',
  },
  {
    id: 'prewedding',
    num: '03',
    title: 'Pre-Wedding & Couple Monographs',
    startingPrice: 'From ₹45,000',
    src: '/assets/gallery/photo-15.png',
    summary:
      'Unhurried sessions across Nandi Hills, Coorg estates, heritage architecture, or our Indiranagar daylight loft.',
  },
  {
    id: 'maternity',
    num: '04',
    title: 'Maternity, Newborn & Family Milestones',
    startingPrice: 'From ₹15,000',
    src: '/assets/gallery/photo-16.png',
    summary:
      'Calm, natural-light studio and home portraits celebrating motherhood, newborns, and early childhood.',
  },
  {
    id: 'cultural',
    num: '05',
    title: 'Cultural & Heritage Ceremonies',
    startingPrice: 'From ₹25,000',
    src: '/assets/gallery/photo-17.png',
    summary:
      'Namakaranam, Langha Voni (Half-Saree), Griha Pravesh, and intimate milestone family gatherings.',
  },
  {
    id: 'headshots',
    num: '06',
    title: 'Executive Portraits & Commercial Films',
    startingPrice: 'From ₹8,500',
    src: '/assets/gallery/photo-18.png',
    summary:
      'Tethered portraits for founders and creatives, jewellery & brand lookbooks, and DGCA-certified 4K aerial films.',
  },
];

export const ALBUM_SPREADS = [
  {
    spread: 1,
    chapter: 'Chapter I — Quiet Mornings',
    leftPhoto: '/assets/gallery/photo-1.png',
    leftCaption: '06:15 AM · Jasmine & Kanjivaram Silk',
    rightPhoto: '/assets/gallery/photo-2.png',
    rightCaption: 'Soft north-facing light in the family home.',
    quote: '“Before the music began, there was only laughter in the courtyard.”',
  },
  {
    spread: 2,
    chapter: 'Chapter II — Beneath the Canopy',
    leftPhoto: '/assets/gallery/photo-5.png',
    leftCaption: '10:30 AM · Courtyard Muhurtham',
    rightPhoto: '/assets/gallery/photo-9.png',
    rightCaption: 'Seven steps around sacred embers, observed quietly.',
    quote: '“Nothing staged—every glance remembered just as it happened.”',
  },
  {
    spread: 3,
    chapter: 'Chapter III — Archival Print',
    leftPhoto: '/assets/gallery/photo-13.png',
    leftCaption: '08:30 PM · Evening Toasts',
    rightPhoto: '/assets/gallery/photo-21.png',
    rightCaption: 'Hand-bound Belgian linen · 320 GSM cotton rag.',
    quote: '“Made to outlive screens—held by generations.”',
  },
];

export const WEDDING_PACKAGES = [
  {
    id: 'moment',
    name: 'The Moment',
    price: 75000,
    tag: 'Intimate Single Event',
    subtitle: 'Editorial still coverage for intimate ceremonies, engagements, or milestone evenings.',
    features: [
      '6 hours continuous documentary photography',
      'Lead photographer + lighting assistant',
      '300+ color-graded archival images',
      'Private online monograph within 14 days',
    ],
  },
  {
    id: 'story',
    name: 'The Story',
    price: 165000,
    tag: 'Full-Day Photo & Cinema',
    subtitle: 'Full-day wedding photography & 4K highlight film with dual candid perspectives.',
    features: [
      '12 hours full-day photography & cinema film',
      '2 editorial photographers + 1 cinematographer',
      '650+ stills + 4-minute 4K highlight film',
      'Pre-event visual consultation & pacing',
    ],
  },
  {
    id: 'heirloom',
    name: 'The Heirloom',
    price: 325000,
    tag: 'Multi-Day Monograph',
    subtitle: 'Complete multi-day wedding coverage, feature cinema film, and Belgian linen heirloom album.',
    features: [
      'Up to 3 days multi-event coverage',
      'Creative director + 4-person photo/cinema unit',
      '1,200+ stills + 12-min feature film + reels',
      '40-spread lay-flat Belgian linen archival album',
    ],
  },
];

export const SINGLE_SESSIONS = [
  {
    id: 'headshots-session',
    name: 'Executive Portraits',
    price: 8500,
    duration: '60–90 Mins · Indiranagar Studio',
    description: 'Tethered review, 2 wardrobe changes, and 6 retouched editorial portraits.',
  },
  {
    id: 'model-portfolio',
    name: 'Model & Fashion Portfolio',
    price: 12500,
    duration: '3 Hours · 3 Looks · Studio & Outdoor',
    description: 'Pose direction, sculpted editorial lighting, comp card frames, and 20 retouched portraits.',
  },
  {
    id: 'baby-milestone',
    name: 'Baby Milestone & Newborn',
    price: 15000,
    duration: '2 Hours · Studio or Home',
    description: 'Unhurried natural-light session with parent portraits and 25 edited frames.',
  },
  {
    id: 'maternity-session',
    name: 'Maternity Essay',
    price: 18000,
    duration: '2.5 Hours · Studio & Daylight',
    description: 'Wardrobe notes, soft window or studio mood lighting, and 35 curated frames.',
  },
  {
    id: 'prewedding-session',
    name: 'Pre-Wedding Couple Story',
    price: 45000,
    duration: 'Full Day · Bangalore / Destination',
    description: 'Art-directed couple essay across 2 locations with 80+ graded photographs.',
  },
];

export const ADDONS = [
  { id: 'extra-hours', label: 'Extra Coverage (+3 hrs)', price: 15000 },
  { id: 'second-photographer', label: 'Second Photographer', price: 25000 },
  { id: 'drone', label: '4K Aerial Drone', price: 20000 },
  { id: 'same-day-edit', label: 'Same-Day Reception Film', price: 35000 },
  { id: 'heirloom-album', label: 'Archival Linen Album', price: 30000 },
  { id: 'pre-wedding', label: 'Pre-Wedding Essay', price: 45000 },
];

export const CLIENT_REVIEWS = [
  {
    id: 'r1',
    name: 'Ananya & Vikram Rao',
    event: 'Taj West End · Bangalore',
    photo: '/assets/gallery/photo-5.png',
    quote:
      'Dreambox never once asked us to pause or perform for the camera. Every emotion—from quiet family mornings to the midnight sangeet—feels completely honest.',
  },
  {
    id: 'r2',
    name: 'Dr. Priya Nair',
    event: 'Indiranagar Studio · Executive Portraits',
    photo: '/assets/gallery/photo-8.png',
    quote:
      'Effortless pacing, architectural lighting, and portraits that feel genuinely like us—delivered with remarkable precision.',
  },
  {
    id: 'r3',
    name: 'Meera & Siddharth Menon',
    event: 'Jayanagar · Maternity & Naming Ceremony',
    photo: '/assets/gallery/photo-7.png',
    quote:
      'From our maternity essay to our daughter’s Namakaranam, the calm presence of the team made all the difference. Our linen album is a family heirloom.',
  },
];

export const TRUSTED_VENUES = [
  'Taj West End',
  'The Leela Palace',
  'Bangalore Palace',
  'Tamarind Tree',
  'ITC Windsor',
  'The Ritz-Carlton',
];

export const JOURNAL_GUIDES = [
  {
    id: 'j1',
    tag: 'Weddings',
    readTime: '4 min read',
    title: 'Morning Muhurtham Light: Designing Calm Timelines',
    src: '/assets/gallery/photo-1.png',
    excerpt: 'Why early daylight and twenty unhurried minutes transform heritage wedding photography.',
    body: [
      'Morning ceremonies hold a softness that artificial lighting can rarely imitate. Positioning bridal preparations near a wide north- or east-facing window preserves the richness of Kanjivaram gold and natural skin tones.',
      'Leaving twenty quiet minutes after hair and jewellery are complete allows us to craft unhurried heirloom portraits before the courtyard fills.',
    ],
  },
  {
    id: 'j2',
    tag: 'Editorial & Model',
    readTime: '3 min read',
    title: 'Wardrobe & Movement for Model Portfolios and Couple Essays',
    src: '/assets/gallery/photo-6.png',
    excerpt: 'Selecting architectural tailoring, fluid fabrics, and palettes that age gracefully.',
    body: [
      'Avoid tight micro-patterns or neon hues that distract from expression. Pair one sharply tailored monochrome look with two fluid silhouettes in ivory, charcoal, or earth tones.',
      'Movement brings stillness to life—walking naturally, adjusting a lapel, or pausing in side-light reveals confidence far better than rigid posing.',
    ],
  },
  {
    id: 'j3',
    tag: 'Portraiture',
    readTime: '3 min read',
    title: 'Executive Portraits vs. Fine-Art Monographs',
    src: '/assets/gallery/photo-8.png',
    excerpt: 'How light direction and background restraint shape presence for leaders and artists.',
    body: [
      'Clean frontal fill conveys clarity and approachability for corporate leadership, while directional feathered light introduces sculptural depth for press features and creative monographs.',
    ],
  },
];

export const BOOKING_FAQS = [
  {
    q: 'How early should we reserve wedding or session dates?',
    a: 'We recommend inquiring 4–9 months ahead for peak wedding dates (Nov–Feb & Apr–May), and 1–3 weeks ahead for model portfolios, maternity essays, or studio portraits.',
  },
  {
    q: 'What is the delivery timeline for monographs and films?',
    a: 'Studio portraits and model portfolios are delivered within 5–7 days. Weddings receive a curated preview within 72 hours, the complete gallery in 21 days, and cinema films in 4–6 weeks.',
  },
  {
    q: 'Do you travel outside Bangalore?',
    a: 'Yes—our team regularly documents celebrations and editorial commissions across Coorg, Chikmagalur, Mysuru, Goa, Udaipur, Mumbai, and international destinations.',
  },
  {
    q: 'How do retainers and date changes work?',
    a: 'A 30% retainer reserves your date exclusively. If plans shift unexpectedly, your retainer transfers once to an available date within 12 months.',
  },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
