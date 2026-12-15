import { lazy, Suspense } from 'react';
import RemoteBoundary from './RemoteBoundary';

const HotelSearch = lazy(() => import('hotel_search/HotelSearch'));

export default function App() {
  return (
    <div>
      <header><h1>StayLite</h1></header>
      <main>
        <RemoteBoundary name="Hotel search">
          <Suspense fallback={<p>Loading hotel search…</p>}>
            <HotelSearch apiUrl="http://localhost:4000" />
          </Suspense>
        </RemoteBoundary>
      </main>
    </div>
  );
}