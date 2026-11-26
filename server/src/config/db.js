import { MongoClient } from 'mongodb';
import 'dotenv/config';

const client = new MongoClient(process.env.MONGO_URI);
const sportNestDb = client.db("sport_nest_db");

export const facilitiesCollection = sportNestDb.collection("facilities");
export const facilitiesBookingCollection = sportNestDb.collection("facilitiesBooking");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  }
}
