import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const uri = process.env["MONGODB_URI"];

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  await mongoose.connect(uri);
  console.warn("[database] Connected to MongoDB");
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
