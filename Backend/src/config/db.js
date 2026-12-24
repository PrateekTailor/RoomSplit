import mongoose, { mongo } from "mongoose";

function connectDB(url){
    try {
        const connection = mongoose.connect(url);
        console.log("Database was connected");
    } catch (error) {
        console.error("Database was not connect");
        throw error;
    }
}

export default connectDB;