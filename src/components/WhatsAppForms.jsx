'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';
import { useToday } from './DateFields';

function useWhatsApp(build) {
  const [url, setUrl] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const next = whatsappUrl(build(Object.fromEntries(new FormData(e.currentTarget))));
    setUrl(next);
    window.open(next, '_blank', 'noopener');
  };
  const status = url && (
    <p className="small" role="status">
      WhatsApp should have opened with your message. Press send there to reach us.{' '}
      <a href={url} target="_blank" rel="noopener noreferrer">Open it again</a>
    </p>
  );
  return [submit, status];
}

export function TableForm() {
  const today = useToday();
  const [submit, status] = useWhatsApp(
    (d) =>
      `Hello Parth Restaurant, I would like to reserve a table.\n\nName: ${d.name}\nDate: ${d.date.split('-').reverse().join('/')}\nTime: ${d.time}\nPeople: ${d.people}\n\nPlease confirm.`
  );
  return (
    <form className="card-form" onSubmit={submit}>
      <div className="field-grid">
        <label className="field"><span>Your name</span><input name="name" autoComplete="name" required maxLength={80} /></label>
        <label className="field"><span>People</span><input name="people" type="number" inputMode="numeric" min={1} max={60} defaultValue={2} required /></label>
        <label className="field"><span>Date</span><input name="date" type="date" min={today || undefined} required /></label>
        <label className="field"><span>Time</span><input name="time" type="time" min="06:00" max="22:00" required /></label>
      </div>
      <button className="btn"><MessageCircle size={20} aria-hidden /> Request a table on WhatsApp</button>
      {status}
    </form>
  );
}

export function ContactForm() {
  const [submit, status] = useWhatsApp(
    (d) => `Hello Parth Hotel, this is ${d.name}.\nAbout: ${d.topic}\n\n${d.message}`
  );
  return (
    <form className="card-form" onSubmit={submit}>
      <div className="field-grid">
        <label className="field"><span>Your name</span><input name="name" autoComplete="name" required maxLength={80} /></label>
        <label className="field">
          <span>About</span>
          <select name="topic">
            {['Room booking', 'Restaurant', 'Group stay or event', 'Feedback', 'Something else'].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="field"><span>Message</span><textarea name="message" rows={5} required maxLength={1000} /></label>
      <button className="btn"><MessageCircle size={20} aria-hidden /> Send on WhatsApp</button>
      {status}
    </form>
  );
}
