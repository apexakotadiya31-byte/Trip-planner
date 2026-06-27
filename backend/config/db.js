const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        
        if (!uri) {
            console.error("CRITICAL ERROR: MONGO_URI is undefined. Check your .env file.");
            process.exit(1);
        }

        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection Failed: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;