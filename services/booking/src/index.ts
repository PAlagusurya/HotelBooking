import express from "express";
import { randomUUID } from "node:crypto";

const HOTEL_SERVICE_URL = process.env.HOTEL_SERVICE_URL ?? "http://localhost:4001";

interface Hotel {
    id: string;
    name: string;
    city: string;
    pricePerNight: number;
}

interface Booking {
    id: string;
    hotelId: string;
    guestName: string;
    checkIn: string;
    checkOut: string;
    createdAt: string;
}

const app = express();
app.use(express.json());

const bookings: Booking[] = []

app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})

app.get("/bookings", (req, res) => {
    res.json(bookings)
})

app.post("/bookings", async (req, res) => {
    const { hotelId, guestName, checkIn, checkOut } = req.body ?? {}

    if (!hotelId || !guestName || !checkIn || !checkOut) {
        res.status(400).json({ error: "hotelId, guestName, checkIn and checkOut are required" });
        return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
        res.status(400).json({ error: "checkOut must be after checkIn" });
        return;
    }

    let hotelResponse: Response;
    try {
        hotelResponse = await fetch(`${HOTEL_SERVICE_URL}/hotels/${hotelId}`, {
            // I set timeouts on service-to-service calls so one slow dependency can't cascade failures. Fail fast, return 503, and let the client retry.
            signal: AbortSignal.timeout(2000)
        })
    } catch {
        //Booking couldn't reach Hotel Service at all, for example because it's down or not started. It means "try again later"
        res.status(503).json({ error: "Hotel service unavailable" });
        return;
    }

    if (hotelResponse.status === 404) {
        res.status(400).json({ error: `Unknown hotelId: ${hotelId}` });
        return;
    }

    if (!hotelResponse.ok) {
        //Booking called Hotel Service and got a broken or unexpected reply. Booking itself is fine, but the service it depends on misbehaved
        res.status(502).json({ error: "Hotel service returned an error" });
        return;
    }

    const hotel = (await hotelResponse.json()) as Hotel

    const booking: Booking = {
        id: randomUUID(),
        hotelId: hotel.id,
        guestName,
        checkIn,
        checkOut,
        createdAt: new Date().toISOString(),
    }

    bookings.push(booking)
    res.status(201).json(booking);
})

app.listen(4002, () => {
    console.log("booking service on 4002");
});