import mongoose, { trusted } from "mongoose";

const candidateSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        
    },
    address: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true
    },
    resumeUrl: {
        type: String,
        required: true
    },
    appliedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
    }]
}, {timestamps: true})

export const Candidate = mongoose.model("Candidate", candidateSchema)