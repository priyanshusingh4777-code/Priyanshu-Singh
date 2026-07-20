import { Motorcycle, ModificationPreset, CustomShop, GalleryItem } from './types';

// Import local images
import heroBike from './assets/images/hero_bike_1784527150958.jpg';
import dukeCustom from './assets/images/duke_custom_1784527166071.jpg';
import pulsarCustom from './assets/images/pulsar_custom_1784527177596.jpg';

export const SUPPORTED_MODELS: Motorcycle[] = [
  {
    id: 'yamaha-r15-v3',
    brand: 'Yamaha',
    model: 'R15 V3',
    year: '2021',
    specs: { engine: '155 cc VVA SOHC', power: '18.6 HP', torque: '14.1 Nm', weight: '142 kg' },
    image: 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'yamaha-r15-v4',
    brand: 'Yamaha',
    model: 'R15 V4',
    year: '2023',
    specs: { engine: '155 cc Liquid Cooled SOHC', power: '18.4 HP', torque: '14.2 Nm', weight: '141 kg' },
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ktm-duke-200',
    brand: 'KTM',
    model: 'Duke 200',
    year: '2022',
    specs: { engine: '199.5 cc Liquid Cooled DOHC', power: '25 HP', torque: '19.3 Nm', weight: '159 kg' },
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ktm-duke-390',
    brand: 'KTM',
    model: 'Duke 390',
    year: '2023',
    specs: { engine: '373.2 cc DOHC Single', power: '43.5 HP', torque: '37 Nm', weight: '167 kg' },
    image: dukeCustom
  },
  {
    id: 'ktm-rc-200',
    brand: 'KTM',
    model: 'RC 200',
    year: '2022',
    specs: { engine: '199.5 cc DOHC Single', power: '25 HP', torque: '19.2 Nm', weight: '160 kg' },
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ktm-rc-390',
    brand: 'KTM',
    model: 'RC 390',
    year: '2023',
    specs: { engine: '373.2 cc DOHC Single', power: '43.5 HP', torque: '37 Nm', weight: '172 kg' },
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bajaj-pulsar-ns200',
    brand: 'Bajaj',
    model: 'Pulsar NS200',
    year: '2023',
    specs: { engine: '199.5 cc Triple Spark SOHC', power: '24.5 HP', torque: '18.7 Nm', weight: '158 kg' },
    image: pulsarCustom
  },
  {
    id: 'dominar-400',
    brand: 'Dominar',
    model: 'Dominar 400',
    year: '2022',
    specs: { engine: '373.3 cc Liquid Cooled DOHC', power: '40 HP', torque: '35 Nm', weight: '193 kg' },
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=600'
  }
];

export const ALL_COMPATIBLE_BRANDS = [
  { name: 'Yamaha', models: ['R15 V3', 'R15 V4', 'MT15', 'FZ V3', 'FZ25'] },
  { name: 'KTM', models: ['Duke 125', 'Duke 200', 'Duke 250', 'Duke 390', 'RC 125', 'RC 200', 'RC 390'] },
  { name: 'Bajaj', models: ['Pulsar NS125', 'Pulsar NS160', 'Pulsar NS200', 'Pulsar N160', 'Pulsar N250', 'Pulsar RS200'] },
  { name: 'Dominar', models: ['Dominar 250', 'Dominar 400'] }
];

export const MODIFICATION_CATEGORIES = [
  { name: 'Paint & Body', items: ['Custom Paint Job', 'Vinyl Wraps', 'Body Kits', 'Fairing Kits', 'Aerodynamic Winglets', 'Tank Pads', 'Decals & Graphics'] },
  { name: 'Performance & Mechanical', items: ['Performance Exhaust System', 'Upgraded Suspension', 'Brake Calipers & Lines', 'Custom Wheels & Alloy Rims', 'Performance Tyres', 'Engine Guards', 'Crash Guards'] },
  { name: 'Lights & Electrical', items: ['LED Lights Underglow', 'Projector Headlights', 'Tail Lights', 'Indicators'] },
  { name: 'Ergonomics & Controls', items: ['Custom Handlebars', 'Bar-end Mirrors', 'Comfort Seats', 'Adjustable Levers'] },
  { name: 'Carbon Fiber', items: ['Carbon Fiber Fender', 'Carbon Fiber Side Panels', 'Carbon Fiber Engine Cover'] }
];

export const PRESETS: ModificationPreset[] = [
  {
    id: 'motogp',
    name: 'MotoGP Edition',
    description: 'Track-ready aerodynamic fairings, slick racing wraps, custom Brembo caliper covers, and low-profile double-bubble windshield.',
    category: 'Sport',
    prompt: 'Convert into a MotoGP track-spec superbike with official team decals, high-performance exhaust, and aggressive winglets.',
    accentColor: '#0066FF',
    glowColor: 'rgba(0, 102, 255, 0.4)',
    imageAfter: heroBike
  },
  {
    id: 'streetfighter',
    name: 'Streetfighter',
    description: 'Raw, aggressive naked look. Stripped fairings, high-rise handlebars, customized LED projector headlamp, and a shorty exhaust.',
    category: 'Street',
    prompt: 'Transform into an aggressive naked streetfighter with exposed frame, high handlebar, underbelly exhaust, and sharp bar-end mirrors.',
    accentColor: '#FF5500',
    glowColor: 'rgba(255, 85, 0, 0.4)',
    imageAfter: dukeCustom
  },
  {
    id: 'stealth',
    name: 'Stealth Edition',
    description: 'Ultimate blackout treatment. Satin matte-black paint, smoke-tinted lenses, blacked-out steel trellis, and high-gloss carbon accents.',
    category: 'Premium',
    prompt: 'Apply complete matte black stealth theme with smoked LED lighting, glossy black carbon elements, and sleek integrated taillight.',
    accentColor: '#333333',
    glowColor: 'rgba(100, 100, 100, 0.2)',
    imageAfter: pulsarCustom
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    description: 'Neon glowing wheel rim wraps, high-contrast holographic decals, custom futuristic console screen, and deep violet/cyan accents.',
    category: 'Futuristic',
    prompt: 'Apply futuristic cyberpunk motorcycle design with glowing cyan and hot pink wheel rims, holographic body decals, and industrial exposed conduits.',
    accentColor: '#FF00FF',
    glowColor: 'rgba(255, 0, 255, 0.5)',
    imageAfter: heroBike
  },
  {
    id: 'batman',
    name: 'Batman Edition',
    description: 'Vantablack body structure, angular stealth panels, custom bat-wing winglets, and dual high-intensity cool-white projector lamps.',
    category: 'Themed',
    prompt: 'Give it a Gotham Knight theme with sharp stealth armour plate fairings, vantablack paint, and glowing high-intensity blue-white LED front lights.',
    accentColor: '#00FFFF',
    glowColor: 'rgba(0, 255, 255, 0.4)',
    imageAfter: pulsarCustom
  },
  {
    id: 'luxury-gold',
    name: 'Luxury Gold',
    description: '24K gold plated trims, metallic charcoal body wrap, custom forged brass rims, and custom-stitched premium leather alcantara seat.',
    category: 'Premium',
    prompt: 'Modify into a luxurious gold edition, with 24k gold accents on rims, frame, calipers, and chain drive, with a matte charcoal body.',
    accentColor: '#FFD700',
    glowColor: 'rgba(255, 215, 0, 0.4)',
    imageAfter: dukeCustom
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Yamaha R15 MotoGP Racer V4',
    model: 'R15 V4',
    category: 'Sport',
    likes: 342,
    image: heroBike,
    author: 'RiderX_99',
    prompt: 'MotoGP superbike custom bodykit, custom exhausts, blue and gold decals'
  },
  {
    id: 'g-2',
    title: 'KTM Duke 390 Neon Streetfighter',
    model: 'Duke 390',
    category: 'Streetfighter',
    likes: 289,
    image: dukeCustom,
    author: 'KTM_Duke_Boss',
    prompt: 'Extreme neon orange trellis frame, shorty exhaust, customized handlebars, bar-end mirrors'
  },
  {
    id: 'g-3',
    title: 'Bajaj Pulsar NS200 Gotham Edition',
    model: 'Pulsar NS200',
    category: 'Batman',
    likes: 512,
    image: pulsarCustom,
    author: 'DarkKnight_Rider',
    prompt: 'Batman Stealth theme, matte dark grey paint, golden-bronze highlights, winglets, white LED projection headlights'
  },
  {
    id: 'g-4',
    title: 'Dominar 400 Adventure Tourer',
    model: 'Dominar 400',
    category: 'Adventure',
    likes: 198,
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=600',
    author: 'WanderLust_Moto',
    prompt: 'Adventure Tourer build with tall visor, side panniers, dual crash guard, auxiliary fog lights'
  }
];

export const CUSTOM_SHOPS: CustomShop[] = [
  {
    id: 'shop-1',
    name: 'RevHeads Custom Performance',
    type: 'Full Service Garage',
    rating: 4.8,
    reviewsCount: 124,
    distance: '2.4 km',
    address: '45, Industrial Auto Cluster, Sector 4, Pune, MH',
    phone: '+91 98765 43210',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'shop-2',
    name: 'Stealth Dynamics Wraps & Paint',
    type: 'Custom Paint',
    rating: 4.9,
    reviewsCount: 86,
    distance: '3.8 km',
    address: 'B-12, Automotive Gali, Koramangala, Bengaluru, KA',
    phone: '+91 98123 45678',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600',
    isPopular: true
  },
  {
    id: 'shop-3',
    name: 'CarbonCrafters Composite Kits',
    type: 'Body Kit Specialist',
    rating: 4.7,
    reviewsCount: 65,
    distance: '5.1 km',
    address: 'Plot 88, Automotive Hub, Okhla Phase 3, New Delhi, DL',
    phone: '+91 95555 12345',
    coordinates: { lat: 28.6139, lng: 77.209 },
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'shop-4',
    name: 'Apex Precision Tuning & Dyno',
    type: 'Performance Tuning',
    rating: 4.9,
    reviewsCount: 142,
    distance: '6.7 km',
    address: '3/A, Speedways Road, Bandra West, Mumbai, MH',
    phone: '+91 99999 88888',
    coordinates: { lat: 19.076, lng: 72.8777 },
    image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600'
  }
];
