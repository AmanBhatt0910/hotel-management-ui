export const rooms = [
  {
    slug: 'deluxe-mountain-view',
    name: 'Deluxe Mountain View Room',
    price: 3499,
    sleeps: 2,
    summary: 'A double bed beside a wide window that looks out over the hills.',
    photos: [
      { src: '/photos/mountain-1.jpg', alt: 'Double bed beside a wide window looking out to the hills at dusk' },
      { src: '/photos/mountain-2.jpg', alt: 'Room with a double bed, a hill view window and a wooden door' },
      { src: '/photos/mountain-3.jpg', alt: 'Bright room with a double bed, wall-mounted TV and mirrored wardrobe' },
    ],
  },
  {
    slug: 'deluxe',
    name: 'Deluxe Room',
    price: 2999,
    sleeps: 2,
    summary: 'A bright, simply furnished room with a double bed, a warm blanket and a bedside table.',
    photos: [
      { src: '/photos/deluxe-1.jpg', alt: 'Double bed with a purple floral blanket and bedside table' },
      { src: '/photos/deluxe-2.jpg', alt: 'Double bed with a red blanket beside a curtained window' },
    ],
  },
  {
    slug: 'standard',
    name: 'Standard Room',
    price: 2499,
    sleeps: 2,
    summary: 'Our lowest-priced room, with a double bed, full-length curtains and a warm blanket.',
    photos: [
      { src: '/photos/standard-2.jpg', alt: 'Double bed with a rust blanket and full-length brown curtains' },
      { src: '/photos/standard-1.jpg', alt: 'Double bed with white linen, a rust blanket and a bedside table' },
    ],
  },
];

export const getRoom = (slug) => rooms.find((r) => r.slug === slug);

// As published on the hotel's Agoda listing.
export const amenities = [
  { icon: 'Wifi', label: 'Free Wi-Fi' },
  { icon: 'Bath', label: 'Private bathroom with shower' },
  { icon: 'Tv', label: 'Flat-screen TV' },
  { icon: 'Shirt', label: 'Wardrobe and towels' },
  { icon: 'ConciergeBell', label: 'Room service' },
  { icon: 'CircleParking', label: 'Free parking' },
  { icon: 'Utensils', label: 'Restaurant on site' },
  { icon: 'CigaretteOff', label: 'Smoke-free property' },
];
