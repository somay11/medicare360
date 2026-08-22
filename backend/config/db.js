import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer = null;

const connectDB = async () => {
    try {
        // Try real MongoDB first
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 3000,
        });
        console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
        return mongoose.connection.host;
    } catch (error) {
        console.log("⚠️  Local MongoDB not found, starting in-memory MongoDB...");
        try {
            // Fall back to in-memory MongoDB
            memoryServer = await MongoMemoryServer.create();
            const mongoUri = memoryServer.getUri();
            await mongoose.connect(mongoUri, {
                serverSelectionTimeoutMS: 5000,
            });
            console.log(`✅ In-memory MongoDB Connected: ${memoryServer.getUri()}`);
            console.log("ℹ️  Note: Data will not persist after server restarts");
            return "memory";
        } catch (memoryError) {
            console.error(`❌ Failed to connect to any MongoDB: ${memoryError.message}`);
            process.exit(1);
        }
    }
};

// Auto-seed demo data when using in-memory DB
export const isUsingMemoryDB = () => {
    return memoryServer !== null;
};

export const getMemoryServer = () => memoryServer;

export default connectDB;