import { createRoot } from 'react-dom/client';
import HotelSearch from './HotelSearch';

createRoot(document.getElementById('root')!).render(<HotelSearch apiUrl="http://localhost:4000" />);