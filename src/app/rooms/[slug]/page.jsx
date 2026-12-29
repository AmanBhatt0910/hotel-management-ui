import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Amenities from '@/components/Amenities';
import Gallery from '@/components/Gallery';
import QuickBook from '@/components/QuickBook';
import { getRoom, rooms } from '@/data/rooms';
import { inr, site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.summary} ${inr(room.price)} a night at Parth Hotel, near Jageshwar Dham.`,
    alternates: { canonical: `/rooms/${slug}` },
    openGraph: { images: [room.photos[0].src] },
  };
}

export default async function RoomPage({ params }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  return (
    <div className="wrap band">
      <p className="crumb"><Link href="/rooms">All rooms</Link></p>
      <div className="room-detail">
        <Gallery photos={room.photos} />
        <div className="room-info">
          <h1>{room.name}</h1>
          <p>{room.summary}</p>
          <p className="price"><strong>{inr(room.price)}</strong> a night for {room.sleeps}</p>
          <QuickBook room={room.slug} />
          <p className="small">Check-in from {site.checkIn}, check-out by {site.checkOut}. Taxes and availability are confirmed when we reply.</p>
        </div>
      </div>
      <h2>In your room and around the hotel</h2>
      <Amenities />
      <h2>Other rooms</h2>
      <div className="room-others">
        {rooms.filter((r) => r.slug !== slug).map((r) => (
          <Link key={r.slug} href={`/rooms/${r.slug}`} className="room-tile">
            <Image src={r.photos[0].src} alt={r.photos[0].alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span className="room-tile-text"><strong>{r.name}</strong><span>{inr(r.price)} a night</span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
