import { lazy, Suspense } from 'react';

const HotelSearch = lazy(() => import("../../hotel-search/src/HotelSearch"));

export default function App() {
  return (
    <div>
      <header><h1>StayLite</h1></header>
      <main>
        <Suspense fallback={<p>Loading hotel search…</p>}>
          <HotelSearch apiUrl="http://localhost:4000" />
        </Suspense>
      </main>
    </div>
  );
}