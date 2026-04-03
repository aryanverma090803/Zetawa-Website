import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("DEBUG CONNECTION_URI =", process.env.CONNECTION_URI);
    await mongoose.connect(process.env.CONNECTION_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
