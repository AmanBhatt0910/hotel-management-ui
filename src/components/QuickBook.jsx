'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DateFields from './DateFields';

export default function QuickBook({ room }) {
  const router = useRouter();
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });

  const submit = (e) => {
    e.preventDefault();
    router.push(`/booking?${new URLSearchParams(new FormData(e.currentTarget))}`);
  };

  return (
    <form className="quickbook" action="/booking" onSubmit={submit} aria-label="Check the price of a stay">
      {room && <input type="hidden" name="room" value={room} />}
      <DateFields {...dates} onChange={setDates} />
      <label className="field">
        <span>Guests</span>
        <select name="guests" defaultValue="2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <button className="btn">See price</button>
    </form>
  );
}
