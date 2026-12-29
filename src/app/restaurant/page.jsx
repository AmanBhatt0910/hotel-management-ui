import Image from 'next/image';
import MenuBrowser from '@/components/MenuBrowser';
import { TableForm } from '@/components/WhatsAppForms';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Restaurant and menu',
  description: 'Vegetarian Kumaoni, North Indian and Chinese food near Jageshwar Dham. See the full menu with prices and request a table.',
  alternates: { canonical: '/restaurant' },
};

export default function RestaurantPage() {
  return (
    <>
      <div className="split-head">
        <div className="split-text">
          <h1>Kumaoni food with a view of the pines</h1>
          <p>Fresh, home-style and vegetarian. Come for the Kumaoni thali, stay for chai on the terrace.</p>
          <p><strong>Open daily, {site.restaurantHours}</strong></p>
          <div className="actions">
            <a className="btn btn-gold" href="#menu">See the menu</a>
            <a className="btn btn-line" href="#table">Request a table</a>
          </div>
        </div>
        <div className="split-photo">
          <Image src="/photos/terrace.jpg" alt="Terrace tables under a blue umbrella, facing a pine-covered hillside" fill priority sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
      </div>
      <section id="menu" className="wrap band">
        <h2>Menu</h2>
        <MenuBrowser />
      </section>
      <section id="table" className="marigold">
        <div className="wrap band form-split">
          <div>
            <h2>Request a table</h2>
            <p>Travelling with a group or arriving at a busy time? Tell us when, and we will confirm on WhatsApp.</p>
            <p>Prefer to talk? Call <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].label}</a>.</p>
          </div>
          <TableForm />
        </div>
      </section>
    </>
  );
}
