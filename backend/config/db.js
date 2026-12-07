import mongoose from "mongoose";

async function connectDB() {
    const primaryUri = process.env.MONGO_URI;
    const localUri = process.env.LOCAL_MONGO_URI || "mongodb://127.0.0.1:27017/studentdb";

    if (!primaryUri) {
        await mongoose.connect(localUri);
        console.log("Local MongoDB connected");
        return;
    }

    try {
        await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 8000 });
        console.log("MongoDB Atlas connected");
    } catch (atlasError) {
        console.warn("MongoDB Atlas connection failed:", atlasError.message);
        console.warn("Falling back to local MongoDB:", localUri);
        try {
            await mongoose.connect(localUri, { serverSelectionTimeoutMS: 5000 });
            console.log("Local MongoDB connected");
        } catch (localError) {
            console.error("Local MongoDB connection failed:", localError.message);
            process.exit(1);
        }
    }
}

export default connectDB;
