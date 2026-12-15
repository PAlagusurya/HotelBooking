declare module 'hotel_search/HotelSearch' {
    const HotelSearch: React.ComponentType<{ apiUrl: string }>;
    export default HotelSearch;
}

declare module 'booking/BookingForm' {
    const BookingForm: React.ComponentType<{ apiUrl: string; hotelId?: string }>;
    export default BookingForm;
}
