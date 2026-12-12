import express from "express";
import cors from "cors";
import { graphqlHandler } from "./graphql.js";

/* A BFF is a backend tailored to one frontend. 
It hides the internal services, handles CORS and auth in one place, and aggregates calls so the client makes fewer requests
*/

const HOTEL_URL = process.env.HOTEL_SERVICE_URL ?? "http://localhost:4001";
const BOOKING_URL = process.env.BOOKING_SERVICE_URL ?? "http://localhost:4002";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/api/hotels", async (req, res) => {
    try {
        // I encode user input before putting it in a URL so special characters can't change the URL's structure, which also guards against parameter injection
        const city = typeof req.query.city === "string" ? `?city=${encodeURIComponent(req.query.city)}` : "";
        const upstream = await fetch(`${HOTEL_URL}/hotels${city}`, {
            signal: AbortSignal.timeout(2000),
        });
        res.status(upstream.status).json(await upstream.json());
    } catch {
        res.status(503).json({ error: "Hotel service unavailable" });
    }
});

app.post("/api/bookings", async (req, res) => {
    try {
        const upstream = await fetch(`${BOOKING_URL}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body),
            signal: AbortSignal.timeout(2000),
        });
        res.status(upstream.status).json(await upstream.json());
    } catch {
        res.status(503).json({ error: "Booking service unavailable" });
    }
});

app.post("/graphql", graphqlHandler);

app.listen(4000, () => {
    console.log("bff on 4000");
});