const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Trying to connect MongoDB...");
        console.log("URI:", process.env.MONGO_URI);

        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log(`Database: ${conn.connection.name}`);

    } catch (error) {
        console.error("Mongo Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;