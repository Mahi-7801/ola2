export const TOTAL_FRAMES = 240;

export function getFrameUrl(index) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
  const num = String(clamped + 1).padStart(4, '0');
  return `/frames/frame-${num}.jpg`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'specs', label: 'Specs', href: '/specs' },
  { id: 'ownership', label: 'Ownership', href: '/ownership' },
  { id: 'editions', label: 'Editions', href: '/editions' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const HERO_CHAPTERS = [
  {
    id: 'silver',
    numeral: '01',
    edition: 'Industrial Silver',
    range: [0.0, 0.26],
    anchorProgress: 0.19,
    alignment: 'center',
    eyebrow: 'EDITION 01 · INDUSTRIAL SILVER',
    headline: 'OLA Electric.',
    subheadline: 'Silence, sculpted in motion.',
    body: 'A flagship electric scooter conceived with quiet restraint—aerodynamic bodywork balanced over an effortless urban chassis.',
    ctaLabel: null,
  },
  {
    id: 'crimson',
    numeral: '02',
    edition: 'Passion Red',
    range: [0.31, 0.50],
    anchorProgress: 0.42,
    alignment: 'left',
    eyebrow: 'EDITION 02 · PASSION RED',
    headline: 'Pure electric architecture.',
    subheadline: null,
    body: 'Mid-drive IPM motor with integrated MCU, mono-shock rear suspension, and Twin telescopic front forks—engineered with zero exhaust and instant torque.',
    ctaLabel: null,
  },
  {
    id: 'obsidian',
    numeral: '03',
    edition: 'Jet Black',
    range: [0.56, 0.75],
    anchorProgress: 0.65,
    alignment: 'right',
    eyebrow: 'EDITION 03 · JET BLACK',
    headline: 'Precision in every silhouette.',
    subheadline: null,
    body: 'Twin-beam LED DRL optics frame a clean front apron, transitioning smoothly into a flat ergonomic floorboard tuned for daily poise.',
    ctaLabel: null,
  },
  {
    id: 'ocean',
    numeral: '04',
    edition: 'Midnight Blue',
    range: [0.81, 1.0],
    anchorProgress: 0.88,
    alignment: 'bottom',
    eyebrow: 'EDITION 04 · MIDNIGHT BLUE',
    headline: 'Four finishes. One electric flagship.',
    subheadline: null,
    body: 'Seamless Gen-3 hardware and MoveOS+ software—calibrated for up to 320 km IDC flagship range and unmistakable road presence.',
    ctaLabel: 'Reserve a test ride',
  },
];

export const MACRO_VIEWS = [
  {
    numeral: 'I',
    title: 'Twin-Beam LED Signature',
    specHighlight: 'All-LED Projector + Flush DRL',
    caption: 'Sharp daytime running light blades integrated flush into the aerodynamic front shield.',
    image: '/frames/frame-0045.jpg',
    objectPosition: '50% 36%',
    transformOrigin: '50% 36%',
    zoomScale: 1.45,
  },
  {
    numeral: 'II',
    title: 'Rear Blade & Swingarm',
    specHighlight: 'Cast Alloy · Mono Shock Suspension',
    caption: 'Cast alloy wheel paired with mono-shock rear suspension and a wraparound LED tail arc.',
    image: '/frames/frame-0115.jpg',
    objectPosition: '76% 52%',
    transformOrigin: '78% 52%',
    zoomScale: 1.48,
  },
  {
    numeral: 'III',
    title: 'ABS & Twin Telescopic Fork',
    specHighlight: 'Front & Rear Disc · Brake-by-Wire',
    caption: 'ABS with Brake-by-Wire patented sensor regeneration paired with twin telescopic front suspension.',
    image: '/frames/frame-0212.jpg',
    objectPosition: '36% 70%',
    transformOrigin: '34% 72%',
    zoomScale: 1.5,
  },
];

export const PLATFORM_PERSPECTIVES = [
  {
    id: 'optics',
    numeral: '01',
    tabLabel: 'Front Optics',
    eyebrow: 'Illumination & Aerodynamics',
    title: 'Twin-Beam LED Signature',
    spec: 'All-LED Projector · Flush Daytime Blades',
    description:
      'Dual sharp LED blades are recessed cleanly inside the sculpted front apron, casting an unmistakable light signature across twilight streets.',
    image: '/frames/frame-0045.jpg',
    objectPosition: '50% 35%',
  },
  {
    id: 'silhouette',
    numeral: '02',
    tabLabel: 'Side Silhouette',
    eyebrow: '4680 Bharat Cell & Ergonomics',
    title: '5.2 kWh 4680 Bharat Cell Core',
    spec: '320 km IDC Range · 25% Higher Energy Density',
    description:
      'Made in India by Ola, the 4680 Bharat Cell delivers 25% higher energy density and 30% extra range inside a balanced flat-floorboard chassis.',
    image: '/frames/frame-0155.jpg',
    objectPosition: '50% 45%',
  },
  {
    id: 'powertrain',
    numeral: '03',
    tabLabel: 'Rear Drive',
    eyebrow: 'Propulsion & Integrated MCU',
    title: 'Mid-Drive IPM Motor & Mono Shock',
    spec: '13 kW Peak Output · 0–40 km/h in 2.1 s',
    description:
      'Mid-drive IPM propulsion with an integrated MCU delivers 141 km/h flagship speed on S1 Pro+ alongside mono-shock rear suspension.',
    image: '/frames/frame-0115.jpg',
    objectPosition: '50% 45%',
  },
  {
    id: 'braking',
    numeral: '04',
    tabLabel: 'Chassis & Brake',
    eyebrow: 'Control & Active Safety',
    title: 'ABS, Brake-by-Wire & Twin Telescopic Fork',
    spec: 'Patented Sensors · Disc/Disc & CBS Options',
    description:
      'ABS on S1 Pro+ and Brake-by-Wire technology with patented sensors unlock higher range and confident braking alongside twin telescopic front forks.',
    image: '/frames/frame-0212.jpg',
    objectPosition: '45% 55%',
  },
];

export const SPEC_GROUPS = [
  {
    category: 'Powertrain & Performance',
    items: [
      { label: 'Motor Architecture', value: 'Mid Drive IPM with Integrated MCU' },
      { label: 'Peak Power Output', value: '13 kW (S1 Pro+) · 11 kW (Pro / X+) · 7 kW (S1 X)' },
      { label: 'Acceleration (0–40 km/h)', value: '2.1 s (Pro+ 5.2 kWh) · 2.7 s (Pro / X+)' },
      { label: 'Top Speed & Modes', value: '141 km/h Flagship · Hyper, Sport, Normal & Eco' },
    ],
  },
  {
    category: 'Battery & 4680 Bharat Cell',
    items: [
      { label: 'Certified Range (IDC)', value: 'Up to 320 km (5.2 kWh) · 242 / 176 / 108 km' },
      { label: 'Battery Options', value: '5.2 kWh 4680 Bharat Cell · 4 / 3 / 2 kWh' },
      { label: '4680 Cell Advantage', value: '25% Higher Density · 30% Extra Range**' },
      { label: 'Charging (0–80% / Fast)', value: '60% in 15 Min* (X+ 5.2) · 4h 30m – 7h 15m' },
    ],
  },
  {
    category: 'Chassis, Braking & Safety',
    items: [
      { label: 'Frame & Dimensions', value: 'Tubular & Sheet Metal · 1899 × 850 × 1297 mm' },
      { label: 'Front / Rear Suspension', value: 'Twin Telescopic Front · Mono Shock Rear' },
      { label: 'Braking Architecture', value: 'ABS (S1 Pro+) · CBS · Brake-by-Wire Sensors' },
      { label: 'Wheels & Storage', value: 'Alloy Wheels · 34 L Boot (Fits 2 Helmets)' },
    ],
  },
  {
    category: 'Cockpit & MoveOS+',
    items: [
      { label: 'Instrument Display', value: '17.78 cm (7") Touch (Pro) · 4.3" Colour LCD (X)' },
      { label: 'MoveOS Core Features', value: 'Geo & Time-Fencing · Fall + SOS · OTA · GPS' },
      { label: 'MoveOS+ Upgrades', value: 'Hill Hold · Cruise · DIY · Proximity · Road Trip' },
      { label: 'Warranty & HyperCare', value: '3 yrs/40,000 km Scooter · 3 yrs/50,000 km Battery' },
    ],
  },
];

export const BHARAT_CELL_HIGHLIGHTS = [
  { metric: '25%', label: 'Higher Energy Density', note: '4680 Bharat Cell · Made in India by Ola' },
  { metric: '60%', label: 'Charge in 15 Min*', note: 'Faster Charging (*S1 X+ 5.2 kWh)' },
  { metric: '30%', label: 'Extra Range**', note: 'Across the Gen-3 lineup (**Not on S1 X 2 kWh)' },
];

export const GEN3_VARIANTS = [
  {
    id: 's1-pro-plus',
    name: 'S1 Pro+',
    tagline: 'Flagship Performance · 4680 Bharat Cell',
    priceNote: '₹1,59,999 (4 kWh)',
    battery: '5.2 kWh* / 4 kWh (*Bharat Cell)',
    rangeIdc: '320 km / 242 km',
    peakPower: '13 kW · Mid Drive IPM',
    topSpeed: '141 km/h / 128 km/h',
    sprint040: '2.1 s / 2.3 s',
    charge080: '7 h / 4 h 50 min',
    screen: '17.78 cm (7") Touch Screen',
    braking: 'ABS (Front Disc + Rear Disc) · Brake-by-Wire',
    suspension: 'Twin Telescopic / Mono Shock',
    modes: 'Hyper, Sport, Normal & Eco',
    warranty: '3 yrs / 40,000 km Scooter · 3 yrs / 50,000 km Battery',
  },
  {
    id: 's1-pro',
    name: 'S1 Pro',
    tagline: 'All-Rounder Icon · Touch Cockpit',
    priceNote: '₹1,49,999 (4 kWh)',
    battery: '4 kWh / 3 kWh',
    rangeIdc: '242 km / 176 km',
    peakPower: '11 kW · Mid Drive IPM',
    topSpeed: '125 km/h / 117 km/h',
    sprint040: '2.7 s',
    charge080: '4 h 50 min / 7 h 15 min',
    screen: '17.78 cm (7") Touch Screen',
    braking: 'CBS (Front Disc + Rear Disc) · Brake-by-Wire',
    suspension: 'Twin Telescopic / Mono Shock',
    modes: 'Hyper, Sport, Normal & Eco',
    warranty: '3 yrs / 40,000 km Scooter · 3 yrs / 50,000 km Battery',
  },
  {
    id: 's1-x-plus',
    name: 'S1 X+',
    tagline: 'Long-Range Commuter · Brake-by-Wire*',
    priceNote: 'Gen-3 Value Performance',
    battery: '5.2 kWh* / 4 kWh (*Bharat Cell)',
    rangeIdc: '320 km / 242 km',
    peakPower: '11 kW · Mid Drive IPM',
    topSpeed: '125 km/h',
    sprint040: '2.7 s',
    charge080: '4 h 30 min / 4 h 50 min (60% in 15 min* on 5.2)',
    screen: '4.3" Segmented Colour LCD · Physical Key',
    braking: 'CBS (Front Disc + Rear Drum) · Brake-by-Wire*',
    suspension: 'Twin Telescopic / Mono Shock',
    modes: 'Sport, Normal & Eco',
    warranty: '3 yrs / 40,000 km Scooter · 3 yrs / 50,000 km Battery',
  },
  {
    id: 's1-x',
    name: 'S1 X',
    tagline: 'Accessible Everyday Electric',
    priceNote: 'Three Battery Configurations',
    battery: '4 kWh / 3 kWh / 2 kWh',
    rangeIdc: '242 km / 176 km / 108 km',
    peakPower: '7 kW · Mid Drive IPM',
    topSpeed: '123 km/h / 115 km/h / 101 km/h',
    sprint040: '3.0 s / 3.1 s / 3.4 s',
    charge080: '4 h 50 min / 7 h 15 min / 4 h 50 min',
    screen: '4.3" Segmented Colour LCD · Physical Key',
    braking: 'CBS (Front Drum + Rear Drum)',
    suspension: 'Twin Telescopic / Mono Shock',
    modes: 'Sport, Normal & Eco',
    warranty: '3 yrs / 50,000 km Base Battery Warranty',
  },
];

export const MOVEOS_TIERS = [
  {
    id: 'moveos',
    name: 'MoveOS',
    subtitle: "India's most advanced EV OS",
    description: 'The connected foundation that keeps every ride safer, smarter, and always up to date.',
    groups: [
      { title: 'Safety', tagline: 'Protection that thinks ahead.', items: ['Geo-Fencing & Time-fencing', 'Fall Detection + SOS Alerts', 'Hazard Lights'] },
      { title: 'Connectivity', tagline: 'Your Ola, always within reach.', items: ['Ola Electric App', 'Profile', 'GPS & Bluetooth'] },
      { title: 'Vehicle Intelligence', tagline: 'Tech that thinks. Features that grow.', items: ['OTA Updates'] },
      { title: 'Entertainment', tagline: 'Because fun belongs in every journey.', items: ['Music'] },
    ],
  },
  {
    id: 'moveos-plus',
    name: 'MoveOS+',
    subtitle: "India's most advanced EV OS, elevated.",
    description: 'Unlock the full flagship experience with smarter performance, navigation, convenience, and in-ride entertainment.',
    groups: [
      { title: 'Safety', tagline: 'Protection that thinks ahead.', items: ['+ Live Location Sharing', '+ Hill Hold'] },
      { title: 'Performance', tagline: 'Where raw power meets smart control.', items: ['+ Cruise Control', '+ DIY Mode', '+ Advanced Regen', '+ Riding Modes'] },
      { title: 'Convenience', tagline: 'Comfort that adapts to your day.', items: ['+ Proximity Unlock', '+ Reverse Mode + Easy Park', '+ Smartwatch App', '+ Documents'] },
      { title: 'Navigation', tagline: 'Smarter routes, seamless journeys.', items: ['+ Ola Maps', '+ Road Trip Mode', '+ Find + Ping My Scooter', '+ Free-Roam View'] },
      { title: 'Connectivity & Media', tagline: 'Stay connected. Stay entertained.', items: ['+ Calling & Notification Centre', '+ Party & Concert Mode (Built-in Speakers)', '+ Megaphone', '+ Vacation Mode & Bharat Mood'] },
      { title: 'Vehicle Intelligence', tagline: 'Tech that thinks. Features that grow.', items: ['+ Ride Journal', '+ Ride Stats', '+ Energy Insights'] },
    ],
  },
];

export const GEN3_COLOURS = {
  proLine: ['Passion Red', 'Porcelain White', 'Midnight Blue', 'Industrial Silver', 'Stellar Blue', 'Jet Black'],
  xLine: ['Porcelain White', 'Industrial Silver', 'Jet Black', 'Midnight Blue', 'Passion Red'],
  ownership: {
    hyperService: 'HyperService · Up to 90% same-day resolutions across 21 cities',
    finance: 'Pre-approved loans starting at 6.99% p.a. · Cash, Split & Pay, UPI & Cards',
    dimensions: '1899 × 850 × 1297 mm · Tubular & Sheet Metal · 34 L Boot',
  },
};


export const HYPERCARE_PILLARS = [
  {
    id: 'hyperservice',
    eyebrow: 'HyperService',
    title: 'Service, redefined around you.',
    description:
      'Fast, reliable care with up to 90% same-day resolutions across 21 cities. Get service anywhere - at an Ola centre or your trusted garage - with genuine parts, protected warranty, and end-to-end booking on the Ola App.',
    points: [
      'Up to 90% same-day resolutions*',
      'Service at Ola or your trusted garage',
      'Genuine parts with protected warranty',
      'End-to-end service on the Ola App',
    ],
    footnote: '*Across 21 cities. T&C apply.',
  },
  {
    id: 'hyperchargers',
    eyebrow: 'HyperChargers',
    title: 'Be in charge, even on the move.',
    description:
      'A growing HyperCharger network keeps your Ola ready wherever the road takes you - so topping up feels as effortless as the ride itself.',
    points: [
      'Wide charging network access',
      'Convenient top-ups on the go',
      'Built for everyday city and highway rides',
      'Seamless ownership experience',
    ],
    footnote: null,
  },
  {
    id: 'smart-payments',
    eyebrow: 'Smart Payments',
    title: 'Smart choices, smarter payments.',
    description:
      'Bring your Ola home the way that suits you best, with flexible finance and payment options designed to keep ownership simple.',
    points: [
      'Easy EMIs and split payment options',
      'Pre-approved loans starting at 6.99% p.a.',
      'Offline financing available',
      'Cash, Split & Pay, Credit/Debit or UPI',
    ],
    footnote: null,
  },
];

export const EVERYDAY_HIGHLIGHTS = [
  {
    id: 'boot-space',
    label: '34L Boot Space',
    detail: 'Fits 2 helmets with room to spare for everyday carry.',
  },
  {
    id: 'ergonomics',
    label: 'Ergonomic Seating',
    detail: 'Supreme comfort, ride after ride, with an easy flat-floorboard stance.',
  },
  {
    id: 'led-headlamp',
    label: 'LED Headlamp',
    detail: 'Bright, bold, and built to lead with a confident light signature.',
  },
  {
    id: 'alloy-wheels',
    label: 'Alloy Wheels',
    detail: 'Lightweight, stylish, and road-ready for a planted feel.',
  },
  {
    id: 'physical-key',
    label: 'Physical Key',
    detail: 'Ideal for easy access and everyday convenience (S1 X / X+).',
  },
  {
    id: 'frame',
    label: 'Sturdy Frame',
    detail: 'Tubular & sheet metal construction built for Indian roads.',
  },
];

export const EDITIONS = [
  {
    id: 'silver',
    numeral: '01',
    name: 'Industrial Silver',
    code: 'LACQUER · IS-01',
    swatch: '#A1A8B3',
    summary: 'Brushed metallic silver pigment that catches studio rim light cleanly across the sculpted front shield.',
    frame: '/frames/frame-0045.jpg',
    anchorProgress: 0.19,
    specs: [
      { label: 'Finish', value: 'Brushed Metallic Silver' },
      { label: 'Contrast Trim', value: 'Satin Obsidian Floorboard' },
      { label: 'Sequence Range', value: 'Frames 0030 – 0060' },
    ],
  },
  {
    id: 'crimson',
    numeral: '02',
    name: 'Passion Red',
    code: 'LACQUER · PR-02',
    swatch: '#B91C1C',
    summary: 'High-gloss flagship Passion Red paired with dark cast-alloy wheels and warm studio edge highlights.',
    frame: '/frames/frame-0115.jpg',
    anchorProgress: 0.42,
    specs: [
      { label: 'Finish', value: 'Multi-coat Passion Red' },
      { label: 'Contrast Trim', value: 'Brushed Alloy Swingarm' },
      { label: 'Sequence Range', value: 'Frames 0076 – 0120' },
    ],
  },
  {
    id: 'obsidian',
    numeral: '03',
    name: 'Jet Black',
    code: 'LACQUER · JB-03',
    swatch: '#27292E',
    summary: 'Stealth satin-obsidian finish emphasizing sharp sporty decals, slim tail rail, and dark alloy stance.',
    frame: '/frames/frame-0155.jpg',
    anchorProgress: 0.65,
    specs: [
      { label: 'Finish', value: 'Stealth Jet Black' },
      { label: 'Contrast Trim', value: 'Graphite Saddle & Grab Rail' },
      { label: 'Sequence Range', value: 'Frames 0136 – 0178' },
    ],
  },
  {
    id: 'ocean',
    numeral: '04',
    name: 'Midnight Blue',
    code: 'LACQUER · MB-04',
    swatch: '#173A63',
    summary: 'Deep nocturnal navy pigment engineered to shift from midnight indigo to metallic cobalt under studio rim light.',
    frame: '/frames/frame-0212.jpg',
    anchorProgress: 0.88,
    specs: [
      { label: 'Finish', value: 'Deep Metallic Midnight Blue' },
      { label: 'Contrast Trim', value: 'Machined Alloy Wheel Lip' },
      { label: 'Sequence Range', value: 'Frames 0194 – 0228' },
    ],
  },
];

export const STUDIO_CONTACT = {
  city: 'Vinayaka OLA Electric Studio',
  address: 'D No 48-10-20B/1, NTR University Service Road, Gunadala Revenue Ward 2A, Vijayawada, NTR Andhra Pradesh - 520008',
  email: 'concierge@olaelectric-studio.example',
  phone: '+91 92479 89125',
  phoneTel: '+919247989125',
  hours: 'Daily 10:00 AM - 8:00 PM IST',
};

export const WHATSAPP_NUMBER = '919247989125';
export const WHATSAPP_BOOKING_MESSAGE = 'Hi, I would like to book a test ride for an OLA Electric scooter. Please share the available showroom location, test ride timings, and the model variants I can choose from. I would also like to know about current offers, EMI options, and the delivery timeline.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_BOOKING_MESSAGE)}`;
export function whatsappUrlFor(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || WHATSAPP_BOOKING_MESSAGE)}`;
}
export const INSTAGRAM_URL = 'https://www.instagram.com/vinayaka_ola/';
