import { createRoot } from 'react-dom/client';
import BookingForm from './BookingForm';

createRoot(document.getElementById('root')!).render(<BookingForm apiUrl="http://localhost:4000" />);
