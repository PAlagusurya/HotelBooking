export interface Hotel {
    id: string;
    name: string;
    city: string;
    pricePerNight: number;
}

export const hotels: Hotel[] = [
    { id: "h1", name: "Marriott Hyderabad", city: "Hyderabad", pricePerNight: 8500 },
    { id: "h2", name: "Courtyard Bengaluru", city: "Bengaluru", pricePerNight: 6200 },
    { id: "h3", name: "Westin Pune", city: "Pune", pricePerNight: 9100 },
];

