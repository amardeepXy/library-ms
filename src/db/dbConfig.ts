import mongoose, { connect, Mongoose, MongooseError } from "mongoose";
import { envConfig } from "../configs/env.config";
import { logFilePath, logger } from "../lib/pino";

export const connectDb = async () => {
    if(!envConfig.mongoUri) {
        logger.error(new Error("Mongo URI is not loaded into environment"))
        process.exit(1);
    };
    try {
        await connect(envConfig.mongoUri);
            console.log("Connected to MONGODB ✅");
    } catch (error) {
        logger.error(error, '❌ MongoDB connection error:');
        if(error instanceof Error){
            console.log(`Failed to connect to MONGODB\n ${error.message}, see logfile ` + logFilePath);
        }
          process.exit(1);
    }
    
}

mongoose.connection.on("error", (err) => {
    console.error("MongoDb Connection error", err);
})

mongoose.connection.on("disconnected", () => {
  console.warn('⚠️ MongoDB default connection disconnected.');
})