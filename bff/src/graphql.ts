import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";



const HOTEL_URL = process.env.HOTEL_SERVICE_URL ?? "http://localhost:4001";

const schema = buildSchema(`
   type Hotel {
    id: String!
    name: String!
    city: String!
    pricePerNight: Int!
  }
  type Query {
    hotels(city: String): [Hotel!]!
    hotel(id: String!): Hotel
  }
`)

const rootValue = {
    hotels: async ({ city }: { city?: string }) => {
        const q = city ? `?city=${encodeURIComponent(city)}` : "";
        const res = await fetch(`${HOTEL_URL}/hotels${q}`, {
            signal: AbortSignal.timeout(2000),
        });
        return res.json();
    },
    hotel: async ({ id }: { id: string }) => {
        const res = await fetch(`${HOTEL_URL}/hotels/${encodeURIComponent(id)}`, {
            signal: AbortSignal.timeout(2000),
        });
        return res.ok ? res.json() : null;
    },
}

export const graphqlHandler = createHandler({ rootValue, schema })