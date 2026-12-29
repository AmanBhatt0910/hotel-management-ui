import BookingForm from '@/components/BookingForm';
import { getRoom, rooms } from '@/data/rooms';

export const metadata = {
  title: 'Book a room',
  description: 'Choose your room and dates, see the price, and send your booking request to Parth Hotel on WhatsApp.',
  alternates: { canonical: '/booking' },
};

const validDate = (v) =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : '';

export default async function BookingPage({ searchParams }) {
  const q = await searchParams;
  const guests = Number(q.guests);
  const initial = {
    room: getRoom(q.room) ? q.room : rooms[0].slug,
    checkIn: validDate(q.checkIn),
    checkOut: validDate(q.checkOut),
    guests: Number.isInteger(guests) && guests >= 1 && guests <= 8 ? guests : 2,
  };

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Book a room</h1>
          <p>Send us your dates and we will confirm on WhatsApp. No payment is taken on this website.</p>
        </div>
        <div className="aipan" aria-hidden />
      </div>
      <div className="wrap band"><BookingForm key={JSON.stringify(initial)} initial={initial} /></div>
    </>
  );
}
