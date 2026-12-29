import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { directionsUrl, site, whatsappUrl } from '@/lib/site';
import { rooms } from '@/data/rooms';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="aipan" aria-hidden />
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">{site.name}</p>
            <p lang="hi">{site.hindiName}</p>
            <address>
              {site.address.street}<br />
              {site.address.locality}<br />
              {site.address.region} {site.address.pin}
            </address>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <div>
            <h2>Stay</h2>
            <ul>
              {rooms.map((r) => (
                <li key={r.slug}><Link href={`/rooms/${r.slug}`}>{r.name}</Link></li>
              ))}
              <li><Link href="/booking">Book a room</Link></li>
            </ul>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              <li><Link href="/restaurant">Restaurant</Link></li>
              <li><Link href="/restaurant#menu">Menu and prices</Link></li>
              <li><Link href="/about">About and nearby places</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2>Talk to us</h2>
            <ul>
              {site.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a></li>
              ))}
              <li>
                <a href={whatsappUrl('Hello Parth Hotel, I have a question.')} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </a>
              </li>
            </ul>
            <p>Restaurant open {site.restaurantHours}</p>
          </div>
        </div>
        <p className="wrap footer-end">© {new Date().getFullYear()} {site.name}</p>
      </footer>
      <div className="quickbar">
        <a href={`tel:${site.phones[0].tel}`}><Phone size={20} aria-hidden /> Call</a>
        <a href={whatsappUrl('Hello Parth Hotel, I would like to ask about a stay.')} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={20} aria-hidden /> WhatsApp
        </a>
        <Link href="/booking">Book a room</Link>
      </div>
    </>
  );
}
