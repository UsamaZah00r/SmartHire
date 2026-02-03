import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    candidate:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job"
    },
    status:{
        type: String,
        enum: ['apply','pending', 'reviewed', 'approved','rejected'],
        default:"apply"
    }
},{timestamps:true})


export const Application = mongoose.model("Application",applicationSchema)