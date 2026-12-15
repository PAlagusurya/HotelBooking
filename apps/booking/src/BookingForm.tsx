import { useState, type FormEvent } from 'react';

type Props = { apiUrl: string; hotelId?: string };

export default function BookingForm({ apiUrl, hotelId = '' }: Props) {
  const [form, setForm] = useState({ hotelId, guestName: '', checkIn: '', checkOut: '' });
  const [status, setStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus('saving');
    try {
      const res = await fetch(`${apiUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
      setStatus('done');
      setMessage(`Booked! Reference ${data.id}`);
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Booking failed');
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Book a stay</h2>
      <label>Hotel id <input value={form.hotelId} onChange={set('hotelId')} /></label>
      <label>Guest name <input value={form.guestName} onChange={set('guestName')} /></label>
      <label>Check in <input type="date" value={form.checkIn} onChange={set('checkIn')} /></label>
      <label>Check out <input type="date" value={form.checkOut} onChange={set('checkOut')} /></label>
      <button type="submit" disabled={status === 'saving'}>
        {status === 'saving' ? 'Booking…' : 'Book'}
      </button>
      {message && <p role={status === 'error' ? 'alert' : 'status'}>{message}</p>}
    </form>
  );
}
