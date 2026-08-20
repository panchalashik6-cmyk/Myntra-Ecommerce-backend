const mongoose = require("mongoose");

const connectDB = async () => {
    try {

        const uri =
            process.env.MONGO_URI ||
            "mongodb://localhost:27017/myntra";

        await mongoose.connect(uri);

        console.log("MongoDB connected successfully");
        console.log("DATABASE NAME:", mongoose.connection.name);
        console.log("DATABASE HOST:", mongoose.connection.host);

    } catch (error) {

        console.error(
            "MongoDB connection error:",
            error.message
        );

        process.exit(1);
    }
};

module.exports = connectDB;