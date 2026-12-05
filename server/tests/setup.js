import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";

beforeAll(async () => {
  await connectDB(process.env.MONGO_TEST_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});
