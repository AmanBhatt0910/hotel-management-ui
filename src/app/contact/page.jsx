import { ContactForm } from '@/components/WhatsAppForms';
import { directionsUrl, mapEmbedUrl, site } from '@/lib/site';

export const metadata = {
  title: 'Contact and directions',
  description: 'Call or WhatsApp Parth Hotel, or get directions to Toli, Panuwanaula, near Jageshwar Dham in Almora district.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Contact and directions</h1>
          <p>Calling is the quickest way to check a room for tonight.</p>
        </div>
        <div className="aipan" aria-hidden />
      </div>
      <div className="wrap band contact-grid">
        <dl className="contact-facts">
          <div><dt>Phone</dt><dd>{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd></div>
          <div>
            <dt>Address</dt>
            <dd>{site.address.street}<br />{site.address.locality}<br />{site.address.region} {site.address.pin}</dd>
          </div>
          <div><dt>Check-in and check-out</dt><dd>From {site.checkIn}, by {site.checkOut}</dd></div>
          <div><dt>Restaurant</dt><dd>Daily, {site.restaurantHours}</dd></div>
        </dl>
        <div className="map">
          <iframe src={mapEmbedUrl} title="Map showing Parth Hotel and Restaurant" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className="btn" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
      <section className="marigold">
        <div className="wrap band form-split">
          <div>
            <h2>Send us a message</h2>
            <p>Your message opens in WhatsApp, ready to send, so our reply comes straight to your phone.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
