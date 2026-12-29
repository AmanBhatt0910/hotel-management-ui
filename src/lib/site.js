// Single source of truth for business details. Edit here and every page updates.
export const site = {
  name: 'Parth Hotel and Restaurant',
  hindiName: 'पार्थ होटल एंड रेस्टोरेंट',
  url: 'https://www.parthhoteljageshwar.com',
  phones: [
    { label: '+91 97567 05659', tel: '+919756705659' },
    { label: '+91 95578 84358', tel: '+919557884358' },
  ],
  whatsapp: '919557884358',
  address: {
    street: '18, Toli, Post Panuwanaula',
    locality: 'Jageshwar Dham, District Almora',
    region: 'Uttarakhand',
    pin: '263624',
  },
  geo: { lat: 29.6423917, lng: 79.7882134 },
  mapsUrl: 'https://maps.app.goo.gl/Lvhs8jyDCx9NBfte9',
  checkIn: '12:00 pm',
  checkOut: '10:00 am',
  restaurantHours: '6:00 am to 10:00 pm',
  // From the Google listing, read December 2026. Update from time to time.
  google: {
    rating: '4.5',
    count: 32,
    asOf: 'December 2026',
    topics: [
      { label: 'Clean rooms', count: 5 },
      { label: 'Location', count: 4 },
      { label: 'Hospitality', count: 2 },
      { label: 'Delicious food', count: 2 },
      { label: 'Ambience', count: 2 },
      { label: 'Nature', count: 2 },
    ],
  },
};

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.pin}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent('Parth Hotel and Restaurant, Jageshwar Dham, Uttarakhand 263624')}&z=13&output=embed`;

export const whatsappUrl = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

// Straight-line distances, as published on the hotel's Agoda listing.
export const nearby = [
  { name: 'Jageshwar Dham', km: 6.3, note: 'Stone Shiva temples among deodar trees' },
  { name: 'Chitai Temple', km: 8.9, note: 'Golu Devta temple, known for its many bells' },
  { name: 'Zero Point, Binsar', km: 10.3, note: 'Himalayan viewpoint inside the wildlife sanctuary' },
  { name: 'Bright End Corner, Almora', km: 11.1, note: 'Sunrise and sunset viewpoint' },
];
