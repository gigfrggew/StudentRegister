import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
async  function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("mongodb connected successfully")
    } catch (error) {
        console.log("something went wrong while connected to database",error)
    }
}

export default connectDB