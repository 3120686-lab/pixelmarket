import mongoose from "mongoose";

export async function connectDatabase(uri) {
  if (!uri) throw new Error("MONGODB_URI must be set in .env");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}
export async function disconnectDatabase() {
  await mongoose.disconnect();
}
