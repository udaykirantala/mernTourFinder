import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

const app = express();
const port=process.env.PORT||8081;

const connectDB= async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Db is Connected.....!')
    } catch (error) {
        console.log(error);
    }
}

connectDB().then(
    app.listen(port,()=>{
    console.log(`Server running in ${port}`);
})
);