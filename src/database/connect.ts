import mongoose from "mongoose";

export async function connect() {
  try {
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      throw new Error("DATABASE_URL environment variable is not defined");
    }
    await mongoose.connect(dbUrl);
  } catch (error) {
    console.log(error);
  }
}
