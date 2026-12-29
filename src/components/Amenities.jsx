import { Bath, CigaretteOff, CircleParking, ConciergeBell, Shirt, Tv, Utensils, Wifi } from 'lucide-react';
import { amenities } from '@/data/rooms';

const icons = { Bath, CigaretteOff, CircleParking, ConciergeBell, Shirt, Tv, Utensils, Wifi };

export default function Amenities() {
  return (
    <ul className="amenities">
      {amenities.map(({ icon, label }) => {
        const Icon = icons[icon];
        return <li key={label}><Icon size={22} strokeWidth={1.6} aria-hidden />{label}</li>;
      })}
    </ul>
  );
}
