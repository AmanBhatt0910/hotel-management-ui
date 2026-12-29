import Image from 'next/image';
import Link from 'next/link';
import Amenities from '@/components/Amenities';
import { rooms } from '@/data/rooms';
import { inr, site } from '@/lib/site';

export const metadata = {
  title: 'Rooms and prices',
  description: 'Standard, Deluxe and Deluxe Mountain View rooms at Parth Hotel near Jageshwar Dham, from ₹2,499 a night.',
  alternates: { canonical: '/rooms' },
};

export default function RoomsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Rooms and prices</h1>
          <p>Three kinds of room, each with a double bed for two. Check-in is from {site.checkIn} and check-out by {site.checkOut}.</p>
        </div>
        <div className="aipan" aria-hidden />
      </div>
      <div className="wrap band room-rows">
        {rooms.map((r, i) => (
          <article key={r.slug} className="room-row">
            <Link href={`/rooms/${r.slug}`} className="room-row-photo" tabIndex={-1} aria-hidden>
              <Image src={r.photos[0].src} alt="" fill priority={i === 0} sizes="(max-width: 760px) 100vw, 55vw" />
            </Link>
            <div>
              <h2>{r.name}</h2>
              <p>{r.summary}</p>
              <p className="price"><strong>{inr(r.price)}</strong> a night for {r.sleeps}</p>
              <div className="actions">
                <Link className="btn" href={`/booking?room=${r.slug}`}>Book this room</Link>
                <Link className="btn btn-line" href={`/rooms/${r.slug}`}>See {r.photos.length} photos</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="marigold">
        <div className="wrap band">
          <h2>Included with every stay</h2>
          <Amenities />
        </div>
      </section>
    </>
  );
}
