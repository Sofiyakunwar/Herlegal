import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        console.log("Attempting MongoDB connection...");
        console.log("URI:", process.env.MONGODB_URI);
        
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${connectionInstance.connection.host}`);

    } catch (error) {
        console.log("MONGODB CONNECTION ERROR");
        console.log("Message:", error.message);
        console.log("Code:", error.code);
        console.log("Full error:", JSON.stringify(error, null, 2));
        process.exit(1);
    }
}

export default connectDB;