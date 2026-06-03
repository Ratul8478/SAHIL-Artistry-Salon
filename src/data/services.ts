/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Staff } from '../types';

export const SALON_SERVICES: Service[] = [
  // 1. Hair Styling & Cuts (Collages + Transformations)
  {
    id: 'hs-1',
    name: 'Artistic Master Haircut & Signature Blowout',
    category: 'Hair Styling',
    price: 2200,
    duration: 60,
    description: 'Bespoke couture haircut precisely designed by Sahil styled with dry-sculpt techniques, complete with a clarifying wash and soft red-carpet blowout.',
    imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hs-2',
    name: 'High-Fashion Layered Volume Blowout',
    category: 'Hair Styling',
    price: 1800,
    duration: 50,
    description: 'Expert layered crop designed to infuse natural bounce, dramatic dimensional movement, and frame your facial angles beautifully.',
    imageUrl: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hs-3',
    name: 'Chic Face-Framing Short Bob',
    category: 'Hair Styling',
    price: 1500,
    duration: 45,
    description: 'Precisely structured classic bob styled with soft layers, under-taper styling, and fine face-framing textures with subtle honey accents.',
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
  },

  // 2. Hair Coloring & Highlights (Flyer Pricing + Color Showcases)
  {
    id: 'hc-1',
    name: 'Natural Global Hair Colouring',
    category: 'Hair Coloring',
    price: 3999,
    duration: 120,
    description: 'Rich, ammonia-free deep global tint in signature warm mahogany, chocolate brown, or auburn with multi-tone pigments and mirror gloss shine.',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hc-2',
    name: 'French Balayage Dimensional Painting',
    category: 'Hair Coloring',
    price: 4499,
    duration: 180,
    description: 'Premium hand-painted sun-kissed caramel and golden ribbons blended seamlessly from root to tip, complete with an Olaplex molecular seal.',
    imageUrl: 'https://images.unsplash.com/photo-1605497746444-ac9dbd50a950?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hc-3',
    name: 'Premium High-Contrast Full Highlights',
    category: 'Hair Coloring',
    price: 3999,
    duration: 150,
    description: 'Meticulously placed full-head dynamic highlights to create deep contrast, visual depth, and complement your natural hair style beautifully.',
    imageUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=600'
  },

  // 3. Hair Treatments & Smoothening (Keratin & Cysteine)
  {
    id: 'ht-1',
    name: 'Brazilian Keratin Deep Reconstruction',
    category: 'Hair Treatment',
    price: 9500,
    duration: 180,
    description: 'Advanced thermo-active keratin micro-capsule infusion that completely relaxes frizz, restores split-ends, and delivers poker-straight tresses.',
    imageUrl: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ht-2',
    name: 'Cysteine Nourishing Silk Therapy',
    category: 'Hair Treatment',
    price: 6500,
    duration: 120,
    description: 'Natural amino-acid nourishing system to restructure coarse cutical fibers, introducing liquid-smooth silk texture without heavy chemical relaxers.',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },

  // 4. Luxury Nails & Spa Poster
  {
    id: 'ns-1',
    name: 'Sahil Artistry Manicure & Pedicure Ritual',
    category: 'Manicure',
    price: 2500,
    duration: 75,
    description: 'Our deluxe dual therapy pairing a sea-salt rose petal soak, lavender-infused sugar scrub exfoliating wrap, and elegant floral-accented gel nail lacquer polish.',
    imageUrl: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=600'
  },

  // 5. Special Makeups (Bridal & Party Artistry)
  {
    id: 'bm-1',
    name: 'Royal Signature Bridal Makeover Suite',
    category: 'Bridal Makeup',
    price: 18000,
    duration: 240,
    description: 'Imperial luxury makeup ritual curated by Sahil Roy. Includes HD airbrushing, traditional draping, customized lash enhancers, and long-lasting glow setting.',
    imageUrl: 'https://images.unsplash.com/photo-1595891298406-5ab1850378ba?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pm-1',
    name: 'Glamour Evening Party Makeup (HD)',
    category: 'Party Makeup',
    price: 6000,
    duration: 90,
    description: 'High-definition flawless canvas base, customized soft smoky eyes, structured facial contouring, and dynamic eyelash alignment for premium events.',
    imageUrl: 'https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?auto=format&fit=crop&q=80&w=600'
  }
];

export const SALON_STAFF: Staff[] = [
  {
    id: 'st-1',
    name: 'Sahil Roy',
    role: 'Founder & Master Celebrity Makeup Artist',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=600',
    availability: ['11:00 AM', '1:00 PM', '3:30 PM', '5:00 PM', '7:00 PM']
  },
  {
    id: 'st-2',
    name: 'Priya Sen',
    role: 'Senior Editorial Hair Artisan',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    availability: ['11:30 AM', '12:30 PM', '2:00 PM', '4:30 PM', '6:00 PM', '7:30 PM']
  },
  {
    id: 'st-3',
    name: 'Rohan Banerjee',
    role: 'Couture Hair Color Therapist',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
    availability: ['11:00 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:00 PM', '5:30 PM', '7:00 PM']
  },
  {
    id: 'st-4',
    name: 'Ahana Das',
    role: 'Clinical Dermo-Aesthetician & Skin Specialist',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
    availability: ['12:00 PM', '2:30 PM', '4:00 PM', '5:00 PM', '6:30 PM', '8:00 PM']
  }
];

export const SERVICE_CATEGORIES = [
  'All',
  'Hair Styling',
  'Hair Coloring',
  'Hair Treatment',
  'Manicure',
  'Bridal Makeup',
  'Party Makeup'
];
