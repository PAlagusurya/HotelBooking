import { useEffect, useMemo, useState, useTransition } from 'react';

export interface Hotel { id: string; name: string; city: string; pricePerNight: number }
export interface HotelSearchProps { apiUrl: string }

export default function HotelSearch({ apiUrl }: HotelSearchProps) {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  
  useEffect(() => {
    const ctrl = new AbortController();
    async function load() {
      try {
        const res = await fetch(`${apiUrl}/api/hotels`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setHotels(await res.json());
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setError((e as Error).message);
      }
    }
    load();
    return () => ctrl.abort();
  }, [apiUrl]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? hotels.filter((h) => `${h.name} ${h.city}`.toLowerCase().includes(q)) : hotels;
  }, [hotels, query]);

  return (
    <section aria-labelledby="hs-h">
      <h2 id="hs-h">Find a hotel</h2>
      <label htmlFor="hs-q">Search by name or city</label>
      <input id="hs-q" type="search" value={text} onChange={(e) => { setText(e.target.value); startTransition(() => setQuery(e.target.value)); }} />
      {error && <p role="alert">Could not load hotels ({error})</p>}
      <ul style={{ opacity: isPending ? 0.6 : 1 }}>
        {shown.map((h) => <li key={h.id}>{h.name} - {h.city} - Rs {h.pricePerNight}/night</li>)}
      </ul>
    </section>
  );
}
