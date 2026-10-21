import mongoose, { connect, Mongoose } from "mongoose";
import { envConfig } from "../configs/env.config";

export const connectDb = async () => {
    if(!envConfig.mongoUri) {
        console.error("Mongo URI is not loaded into environment")
        process.exit(1);
    };
    try {
        await connect(envConfig.mongoUri);
            console.error('✅ MongoDB default connection established successfully.');
    } catch (error) {
          console.error('❌ MongoDB connection error:', error);
          process.exit(1);
    }
    
}

mongoose.connection.on("error", (err) => {
    console.error("MongoDb Connection error", err);
})

mongoose.connection.on("disconnected", () => {
  console.warn('⚠️ MongoDB default connection disconnected.');
})