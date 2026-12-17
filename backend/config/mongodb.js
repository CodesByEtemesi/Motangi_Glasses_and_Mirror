import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Connected to Database(MongoDB)");
  });

  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "motangi" });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;