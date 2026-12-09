// Service types (badge colors + icons)
export const SERVICE_TYPES = {
  charging: { label: 'Charging', chipLabel: 'Charging', icon: '⚡', color: '#047857', bg: '#d1fae5' },
  repair: { label: 'Repair', chipLabel: 'Repair', icon: '🔧', color: '#1d4ed8', bg: '#dbeafe' },
  'battery-swap': { label: 'Battery Swap', chipLabel: 'Battery', icon: '🔋', color: '#6d28d9', bg: '#ede9fe' },
  towing: { label: 'Towing', chipLabel: 'Towing', icon: '🚚', color: '#b91c1c', bg: '#fee2e2' },
  puncture: { label: 'Puncture / Tyre', chipLabel: 'Tyre', icon: '🛞', color: '#c2410c', bg: '#ffedd5' },
};

// Demo data (baad mein API se replace kar dena)
export const SERVICES = [
  {
    id: 1,
    type: 'charging',
    title: 'Saddar EV Charging Hub',
    address: 'Saddar, Karachi',
    distance: 0.4,
    price: 85,
    unit: 'per kWh',
    phone: '0300-1111111',
    provider: 'Saddar Provider',
    rating: 4.5,
    available: true,
    lat: 24.8607,
    lng: 67.0011,
    description: 'Fast DC charger, open 24/7. Parking aur waiting area maujood hai.',
  },
  {
    id: 2,
    type: 'repair',
    title: 'DHA EV Care Workshop',
    address: 'Phase 5, DHA, Karachi',
    distance: 2.1,
    price: 1500,
    unit: 'per visit',
    phone: '0300-2222222',
    provider: 'DHA Provider',
    rating: 4.2,
    available: true,
    lat: 24.8138,
    lng: 67.064,
    description: 'Certified EV technicians. Battery check-up aur general maintenance.',
  },
  {
    id: 3,
    type: 'towing',
    title: 'Clifton Quick Tow',
    address: 'Clifton Block 4, Karachi',
    distance: 4.8,
    price: 3000,
    unit: 'per trip',
    phone: '0300-3333333',
    provider: 'Clifton Provider',
    rating: 4.0,
    available: true,
    lat: 24.8226,
    lng: 67.03,
    description: 'Emergency towing, 24/7 roadside assistance.',
  },
];

// Provider dashboard ki "My Services" table ke liye demo data
export const MY_SERVICES = [
  { id: 1, title: 'Saddar EV Charging Hub', type: 'charging', price: 85, unit: 'per kWh', available: true },
  { id: 2, title: 'Express Charger', type: 'charging', price: 95, unit: 'per kWh', available: true },
  { id: 3, title: 'Battery Swap Station', type: 'battery-swap', price: 2500, unit: 'per swap', available: true },
  { id: 4, title: 'Mobile Repair Van', type: 'repair', price: 1200, unit: 'per visit', available: true },
  { id: 5, title: 'Tyre Puncture Service', type: 'puncture', price: 500, unit: 'per tyre', available: false },
];
