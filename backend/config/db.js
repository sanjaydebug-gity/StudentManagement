import mongoose from "mongoose";
import logger from "../utils/logger.js";

async function connectDB() {
    const primaryUri = process.env.MONGO_URI;
    const localUri = process.env.LOCAL_MONGO_URI || "mongodb://127.0.0.1:27017/studentdb";

    if (!primaryUri) {
        await mongoose.connect(localUri);
        logger.info("MongoDB connected", { target: "local" });
        return;
    }

    try {
        await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 8000 });
        logger.info("MongoDB connected", { target: "atlas" });
    } catch (atlasError) {
        logger.warn("MongoDB Atlas connection failed; trying local MongoDB", {
            error: atlasError.message
        });
        try {
            await mongoose.connect(localUri, { serverSelectionTimeoutMS: 5000 });
            logger.info("MongoDB connected", { target: "local" });
        } catch (localError) {
            logger.error("Local MongoDB connection failed", {
                error: localError.message
            });
            throw localError;
        }
    }
}

export default connectDB;
