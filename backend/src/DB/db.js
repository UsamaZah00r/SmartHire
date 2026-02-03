import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const DB_URL = process.env.DB_URL
    await mongoose.connect(DB_URL)
    console.log("Database Connected!");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};
