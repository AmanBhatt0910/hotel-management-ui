'use client';

import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { inr, site, whatsappUrl } from '@/lib/site';
import { getRoom, rooms } from '@/data/rooms';
import DateFields from './DateFields';

const parts = (value) => value.split('-').map(Number);
const niceDate = (value) => {
  const [y, m, d] = parts(value);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};
const utc = (value) => {
  const [y, m, d] = parts(value);
  return Date.UTC(y, m - 1, d);
};
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function BookingForm({ initial }) {
  const [dates, setDates] = useState({ checkIn: initial.checkIn, checkOut: initial.checkOut });
  const [slug, setSlug] = useState(initial.room);
  const [guests, setGuests] = useState(initial.guests);
  const [count, setCount] = useState(Math.ceil(initial.guests / 2));
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const room = getRoom(slug);
  const nights =
    dates.checkIn && dates.checkOut ? Math.max(0, Math.round((utc(dates.checkOut) - utc(dates.checkIn)) / 864e5)) : 0;
  const total = nights * count * room.price;

  const submit = (e) => {
    e.preventDefault();
    const url = whatsappUrl(
      [
        'Hello Parth Hotel, I would like to book a stay.',
        '',
        `Name: ${name}`,
        `Room: ${room.name} x ${count}`,
        `Check-in: ${niceDate(dates.checkIn)}`,
        `Check-out: ${niceDate(dates.checkOut)} (${plural(nights, 'night')})`,
        `Guests: ${guests}`,
        `Website estimate: ${inr(total)}`,
        ...(note.trim() ? [`Note: ${note.trim()}`] : []),
        '',
        'Please confirm availability and the final price.',
      ].join('\n')
    );
    setSentUrl(url);
    window.open(url, '_blank', 'noopener');
  };

  return (
    <form className="booking" onSubmit={submit}>
      <div className="booking-fields">
        <fieldset>
          <legend>Choose your room</legend>
          {rooms.map((r) => (
            <label key={r.slug} className="room-pick">
              <input type="radio" name="room" value={r.slug} checked={slug === r.slug} onChange={() => setSlug(r.slug)} />
              <span>{r.name}<small>Sleeps {r.sleeps}</small></span>
              <strong>{inr(r.price)}</strong>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Your stay</legend>
          <div className="field-grid">
            <DateFields {...dates} onChange={setDates} />
            <label className="field">
              <span>Guests</span>
              <select
                value={guests}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setGuests(n);
                  setCount(Math.ceil(n / 2));
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Rooms</span>
              <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
          </div>
          {guests > count * room.sleeps && (
            <p className="hint">Each room sleeps {room.sleeps}. Add a room, or ask us about an extra bed.</p>
          )}
        </fieldset>
        <fieldset>
          <legend>About you</legend>
          <label className="field">
            <span>Your name</span>
            <input name="name" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Anything we should know? (optional)</span>
            <textarea name="note" rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
        </fieldset>
      </div>

      <aside className="summary">
        <h2>Your estimate</h2>
        <div aria-live="polite">
          {nights > 0 ? (
            <>
              <p className="summary-total">{inr(total)}</p>
              <p>{room.name}<br />{inr(room.price)} × {plural(nights, 'night')} × {plural(count, 'room')}</p>
            </>
          ) : (
            <p>Pick your dates to see the price.</p>
          )}
        </div>
        <p className="small">
          Check-in from {site.checkIn}, check-out by {site.checkOut}. We confirm availability, taxes and the final price when we reply.
        </p>
        <button className="btn btn-gold"><MessageCircle size={20} aria-hidden /> Send request on WhatsApp</button>
        {sentUrl && (
          <p className="small" role="status">
            WhatsApp should have opened with your request. Press send there to reach us.{' '}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer">Open it again</a>
          </p>
        )}
        <a className="summary-call" href={`tel:${site.phones[0].tel}`}><Phone size={18} aria-hidden /> Or call {site.phones[0].label}</a>
      </aside>
    </form>
  );
}
