import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
         type:String,
        required:true
    },
    password:{
         type:String,
        required:true
    },
    role:{
        type:String,
        enum:["company","user"],
        default:"user"
        
    },
    profile:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Profile"
    },
    lastLogin: {
    type: Date,
    default: null
  }
   
},{timestamps:true})

export const User = mongoose.model("User",userSchema)