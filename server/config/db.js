// config/db.js
import mongoose from "mongoose";
import { getMongoUri } from "./env.js";

const connectDB = async () => {
    try {
        const mongoUri = getMongoUri();

        if (!mongoUri) {
            throw new Error("MONGODB_URI is required");
        }

        const conn = await mongoose.connect(mongoUri);

        console.log("MongoDB connected successfully");
        return conn;
    } catch (error) {
        console.error(`MongoDB connection error: ${error.message}`);
        process.exit(1); // Exit with failure
    }
};

export default connectDB;
