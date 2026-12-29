import { nearby } from '@/lib/site';

const max = Math.max(...nearby.map((n) => n.km));

export default function Nearby() {
  return (
    <div>
      <ul className="nearby">
        {nearby.map((n) => (
          <li key={n.name}>
            <div className="nearby-top"><strong>{n.name}</strong><span>{n.km} km</span></div>
            <div className="nearby-bar" aria-hidden><i style={{ width: `${(n.km / max) * 100}%` }} /></div>
            <p>{n.note}</p>
          </li>
        ))}
      </ul>
      <p className="small">Distances are in a straight line. Hill roads are longer, so check directions before you set out.</p>
    </div>
  );
}
