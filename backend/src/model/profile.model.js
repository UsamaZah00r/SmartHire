import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    fullname:{
        type:String,
        
    },
    
    address:{
        type:String,
        
    },
    summary:{
        type:String,
        
    },
    skill:{
        type:Array,
    },
   avatar:{
    type:String,
    
   },
   resume:{
    type:String
   }

},{timestamps:true})

export const Profile = mongoose.model("Profile",profileSchema)