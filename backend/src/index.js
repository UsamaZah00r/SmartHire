import { app } from "./app.js";
import { connectDB } from "./DB/db.js";
import dotenv from "dotenv"

dotenv.config({
    path: './.env'
})

connectDB()// will start auto

app.listen(process.env.PORT,()=>{
    console.log(`app is running on Port http://localhost:${process.env.PORT}`);
    
})