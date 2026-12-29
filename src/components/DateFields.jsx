'use client';

import { useEffect, useState } from 'react';

const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const addDays = (value, n) => {
  const [y, m, d] = value.split('-').map(Number);
  return iso(new Date(y, m - 1, d + n));
};

// The visitor's local date, set after mount so server and client markup match.
export function useToday() {
  const [today, setToday] = useState('');
  useEffect(() => setToday(iso(new Date())), []);
  return today;
}

export default function DateFields({ checkIn, checkOut, onChange }) {
  const today = useToday();
  const pickIn = (value) =>
    onChange({ checkIn: value, checkOut: value && (!checkOut || checkOut <= value) ? addDays(value, 1) : checkOut });

  return (
    <>
      <label className="field">
        <span>Check-in</span>
        <input type="date" name="checkIn" required min={today || undefined} value={checkIn} onChange={(e) => pickIn(e.target.value)} />
      </label>
      <label className="field">
        <span>Check-out</span>
        <input
          type="date"
          name="checkOut"
          required
          min={checkIn ? addDays(checkIn, 1) : today || undefined}
          value={checkOut}
          onChange={(e) => onChange({ checkIn, checkOut: e.target.value })}
        />
      </label>
    </>
  );
}
