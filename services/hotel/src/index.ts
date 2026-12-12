import express from "express";
import { hotels } from "./hotel.js";


const app = express();

app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})

app.get("/hotels", (req, res) => {
    const city = req.query.city;
    const result = typeof city === "string" ? hotels.filter((h) => h.city.toLowerCase() === city.toLowerCase()) : hotels;
    res.json(result)
})

app.get("/hotels/:id", (req, res) => {
    const hotel = hotels.find((h) => h.id === req.params.id)
    if (!hotel) {
        res.status(404).json({ error: "Hotel not found" })
        return
    }
    res.json(hotel)
})

app.listen(4001, () => {
    console.log("hotel service on 4001");
})